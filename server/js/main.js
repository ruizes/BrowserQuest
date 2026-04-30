
var fs = require('fs');

global.log = {
    info: function(msg) { console.log("[INFO] " + msg); },
    error: function(msg) { console.error("[ERROR] " + msg); },
    debug: function(msg) { console.debug("[DEBUG] " + msg); }
};

function main(config) {
    var ws = require("./ws"),
        WorldServer = require("./worldserver"),
        _ = require('underscore'),
        server = new ws.MultiVersionWebsocketServer(config.port),
        Metrics = null,
        metrics = null;
    
    if(config.metrics_enabled) {
        try {
            Metrics = require('./metrics');
            metrics = new Metrics(config);
        } catch(e) {
            log.error("Could not load metrics module: " + e);
            config.metrics_enabled = false;
        }
    }
    
    var worlds = [],
        lastTotalPlayers = 0,
        checkPopulationInterval = setInterval(function() {
            if(metrics && metrics.isReady) {
                metrics.getTotalPlayers(function(totalPlayers) {
                    if(totalPlayers !== lastTotalPlayers) {
                        lastTotalPlayers = totalPlayers;
                        _.each(worlds, function(world) {
                            world.updatePopulation(totalPlayers);
                        });
                    }
                });
            }
        }, 1000);
    
    log.info("Starting BrowserQuest game server...");
    
    server.onConnect(function(connection) {
        var Player = require("./player"),
            world,
            connect = function() {
                if(world) {
                    world.connect_callback(new Player(connection, world));
                }
            };
        
        if(metrics) {
            metrics.getOpenWorldCount(function(open_world_count) {
                world = _.min(_.first(worlds, open_world_count), function(w) { return w.playerCount; });
                connect();
            });
        }
        else {
            world = _.detect(worlds, function(world) {
                return world.playerCount < config.nb_players_per_world;
            });
            if(world) {
                world.updatePopulation();
                connect();
            } else {
                log.error("No available world for new player");
            }
        }
    });

    server.onError(function() {
        log.error(Array.prototype.join.call(arguments, ", "));
    });
    
    var onPopulationChange = function() {
        if(metrics) {
            metrics.updatePlayerCounters(worlds, function(totalPlayers) {
                _.each(worlds, function(world) {
                    world.updatePopulation(totalPlayers);
                });
            });
            metrics.updateWorldDistribution(getWorldDistribution(worlds));
        }
    };

    _.each(_.range(config.nb_worlds), function(i) {
        var world = new WorldServer('world'+ (i+1), config.nb_players_per_world, server);
        world.run(config.map_filepath);
        worlds.push(world);
        if(metrics) {
            world.onPlayerAdded(onPopulationChange);
            world.onPlayerRemoved(onPopulationChange);
        }
    });
    
    server.onRequestStatus(function() {
        return JSON.stringify(getWorldDistribution(worlds));
    });
    
    if(config.metrics_enabled && metrics) {
        metrics.ready(function() {
            onPopulationChange();
        });
    }
    
    process.on('uncaughtException', function (e) {
        log.error('uncaughtException: ' + e);
    });
}

function getWorldDistribution(worlds) {
    var distribution = [];
    
    _.each(worlds, function(world) {
        distribution.push(world.playerCount);
    });
    return distribution;
}

function getConfigFile(path, callback) {
    fs.readFile(path, 'utf8', function(err, json_string) {
        if(err) {
            console.error("Could not open config file:", err.path);
            callback(null);
        } else {
            callback(JSON.parse(json_string));
        }
    });
}

var defaultConfigPath = './server/config.json',
    customConfigPath = './server/config_local.json';

process.argv.forEach(function (val, index, array) {
    if(index === 2) {
        customConfigPath = val;
    }
});

getConfigFile(defaultConfigPath, function(defaultConfig) {
    getConfigFile(customConfigPath, function(localConfig) {
        if(localConfig) {
            main(localConfig);
        } else if(defaultConfig) {
            main(defaultConfig);
        } else {
            console.error("Server cannot start without any configuration file.");
            process.exit(1);
        }
    });
});
