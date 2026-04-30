
var Utils = {},
    Types = require("../../shared/js/gametypes");

module.exports = Utils;

Utils.sanitize = function(string) {
    if(typeof string !== 'string') {
        return '';
    }
    var sanitized = string
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<[^>]*>/g, '');
    
    return sanitized
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
};

Utils.random = function(range) {
    return Math.floor(Math.random() * range);
};

Utils.randomInt = function(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

Utils.randomPosition = function(pos, radius) {
    return pos + Utils.random(radius * 2) - radius;
};

Utils.randomOrientation = function() {
    return Utils.random(4);
};

Utils.oppositeOrientation = function(orientation) {
    var opposite = orientation;
    switch(orientation) {
        case Types.Orientations.LEFT:
            opposite = Types.Orientations.RIGHT;
            break;
        case Types.Orientations.UP:
            opposite = Types.Orientations.DOWN;
            break;
        case Types.Orientations.RIGHT:
            opposite = Types.Orientations.LEFT;
            break;
        case Types.Orientations.DOWN:
            opposite = Types.Orientations.UP;
            break;
    }
    return opposite;
};

Utils.randomSpawn = function(spawns) {
    var nbSpawns = spawns.length;
    return spawns[Utils.random(nbSpawns)];
};

Utils.distanceTo = function(entity, otherEntity) {
    var distX = Math.abs(entity.gridX - otherEntity.gridX),
        distY = Math.abs(entity.gridY - otherEntity.gridY);

    return (distX > distY) ? distX : distY;
};
