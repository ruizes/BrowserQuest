
var cls = require("./lib/class"),
    url = require('url'),
    http = require('http'),
    WebSocket = require('ws'),
    Utils = require('./utils'),
    _ = require('underscore'),
    WS = {},
    useBison = false,
    BISON = null;

module.exports = WS;

var Server = cls.Class.extend({
    init: function(port) {
        this.port = port;
    },
    
    onConnect: function(callback) {
        this.connection_callback = callback;
    },
    
    onError: function(callback) {
        this.error_callback = callback;
    },
    
    broadcast: function(message) {
        this.forEachConnection(function(connection) {
            connection.send(message);
        });
    },
    
    forEachConnection: function(callback) {
        _.each(this._connections, callback);
    },
    
    addConnection: function(connection) {
        this._connections[connection.id] = connection;
    },
    
    removeConnection: function(id) {
        delete this._connections[id];
    },
    
    getConnection: function(id) {
        return this._connections[id];
    }
});


var Connection = cls.Class.extend({
    init: function(id, connection, server) {
        this._connection = connection;
        this._server = server;
        this.id = id;
    },
    
    onClose: function(callback) {
        this.close_callback = callback;
    },
    
    listen: function(callback) {
        this.listen_callback = callback;
    },
    
    broadcast: function(message) {
        var data = JSON.stringify(message);
        this._server.forEachConnection(function(conn) {
            if(conn.id !== this.id && conn._connection.readyState === WebSocket.OPEN) {
                try {
                    conn._connection.send(data);
                } catch(e) {
                    log.error("Error broadcasting to connection " + conn.id + ": " + e);
                }
            }
        }.bind(this));
    },
    
    send: function(message) {
        var data;
        if(useBison && BISON) {
            data = BISON.encode(message);
        } else {
            data = JSON.stringify(message);
        }
        this.sendUTF8(data);
    },
    
    sendUTF8: function(data) {
        if(this._connection.readyState === WebSocket.OPEN) {
            try {
                this._connection.send(data);
            } catch(e) {
                log.error("Error sending to connection " + this.id + ": " + e);
            }
        }
    },
    
    close: function(logError) {
        log.info("Closing connection to "+this._connection._socket.remoteAddress+". Error: "+logError);
        this._connection.close();
    }
});


WS.MultiVersionWebsocketServer = Server.extend({
    _connections: {},
    _counter: 0,
    
    init: function(port) {
        var self = this;
        
        this._super(port);
        
        this._httpServer = http.createServer(function(request, response) {
            var path = url.parse(request.url).pathname;
            switch(path) {
                case '/status':
                    if(self.status_callback) {
                        response.writeHead(200);
                        response.write(self.status_callback());
                        break;
                    }
                default:
                    response.writeHead(404);
            }
            response.end();
        });
        this._httpServer.listen(port, function() {
            log.info("Server is listening on port "+port);
        });
        
        this._wss = new WebSocket.Server({
            server: this._httpServer
        });
        
        this._wss.on('connection', function(ws, req) {
            ws.remoteAddress = req.socket.remoteAddress;
            var c = new WS.ModernWebSocketConnection(self._createId(), ws, self);
            
            if(self.connection_callback) {
                self.connection_callback(c);
            }
            self.addConnection(c);
        });
        
        this._wss.on('error', function(error) {
            log.error("WebSocket server error: " + error);
            if(self.error_callback) {
                self.error_callback(error);
            }
        });
    },
    
    _createId: function() {
        return '5' + Utils.random(99) + '' + (this._counter++);
    },
    
    broadcast: function(message) {
        var data = JSON.stringify(message);
        this.forEachConnection(function(connection) {
            if(connection._connection.readyState === WebSocket.OPEN) {
                try {
                    connection._connection.send(data);
                } catch(e) {
                    log.error("Error broadcasting: " + e);
                }
            }
        });
    },
    
    onRequestStatus: function(status_callback) {
        this.status_callback = status_callback;
    }
});


WS.ModernWebSocketConnection = Connection.extend({
    init: function(id, connection, server) {
        var self = this;
        
        this._super(id, connection, server);
        
        this._connection.on('message', function(message) {
            if(self.listen_callback) {
                try {
                    var data;
                    if(typeof message === 'string') {
                        if(useBison && BISON) {
                            data = BISON.decode(message);
                        } else {
                            data = JSON.parse(message);
                        }
                    } else {
                        if(useBison && BISON) {
                            data = BISON.decode(message.toString());
                        } else {
                            data = JSON.parse(message.toString());
                        }
                    }
                    self.listen_callback(data);
                } catch(e) {
                    if(e instanceof SyntaxError) {
                        self.close("Received message was not valid JSON.");
                    } else {
                        throw e;
                    }
                }
            }
        });
        
        this._connection.on('close', function(code, reason) {
            if(self.close_callback) {
                self.close_callback();
            }
            self._server.removeConnection(self.id);
        });
        
        this._connection.on('error', function(error) {
            log.error("WebSocket connection error: " + error);
        });
    }
});
