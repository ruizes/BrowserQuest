
define(['character', 'exceptions'], function(Character, Exceptions) {

    var Player = Character.extend({
        MAX_LEVEL: 10,
    
        init: function(id, name, kind) {
            this._super(id, kind);
        
            this.name = name;
        
            // Renderer
     		this.nameOffsetY = -10;
        
            // sprites
            this.spriteName = "clotharmor";
            this.weaponName = "sword1";
            
            // Class system
            this.playerClass = "warrior";
            this.level = 1;
            this.xp = 0;
            this.maxXp = 100;
            
            // Skill cooldowns
            this.skillCooldowns = {};
        
            // modes
            this.isLootMoving = false;
            this.isSwitchingWeapon = true;
        },
    
        loot: function(item) {
            if(item) {
                var rank, currentRank, msg, currentArmorName;
            
                if(this.currentArmorSprite) {
                    currentArmorName = this.currentArmorSprite.name;
                } else {
                    currentArmorName = this.spriteName;
                }

                if(item.type === "armor") {
                    rank = Types.getArmorRank(item.kind);
                    currentRank = Types.getArmorRank(Types.getKindFromString(currentArmorName));
                    msg = "You are wearing a better armor";
                } else if(item.type === "weapon") {
                    rank = Types.getWeaponRank(item.kind);
                    currentRank = Types.getWeaponRank(Types.getKindFromString(this.weaponName));
                    msg = "You are wielding a better weapon";
                }

                if(rank && currentRank) {
                    if(rank === currentRank) {
                        throw new Exceptions.LootException("You already have this "+item.type);
                    } else if(rank <= currentRank) {
                        throw new Exceptions.LootException(msg);
                    }
                }
            
                log.info('Player '+this.id+' has looted '+item.id);
                if(Types.isArmor(item.kind) && this.invincible) {
                    this.stopInvincibility();
                }
                item.onLoot(this);
            }
        },
    
        /**
         * Returns true if the character is currently walking towards an item in order to loot it.
         */
        isMovingToLoot: function() {
            return this.isLootMoving;
        },
    
        getSpriteName: function() {
            return this.spriteName;
        },
    
        setSpriteName: function(name) {
            this.spriteName = name;
        },
        
        getArmorName: function() {
            var sprite = this.getArmorSprite();
            return sprite.id;
        },
        
        getArmorSprite: function() {
            if(this.invincible) {
                return this.currentArmorSprite;
            } else {
                return this.sprite;
            }
        },
    
        getWeaponName: function() {
            return this.weaponName;
        },
    
        setWeaponName: function(name) {
            this.weaponName = name;
        },
    
        hasWeapon: function() {
            return this.weaponName !== null;
        },
    
        switchWeapon: function(newWeaponName) {
            var count = 14, 
                value = false, 
                self = this;
        
            var toggle = function() {
                value = !value;
                return value;
            };
        
            if(newWeaponName !== this.getWeaponName()) {
                if(this.isSwitchingWeapon) {
                    clearInterval(blanking);
                }
            
                this.switchingWeapon = true;
                var blanking = setInterval(function() {
                    if(toggle()) {
                        self.setWeaponName(newWeaponName);
                    } else {
                        self.setWeaponName(null);
                    }

                    count -= 1;
                    if(count === 1) {
                        clearInterval(blanking);
                        self.switchingWeapon = false;
                    
                        if(self.switch_callback) {
                            self.switch_callback();
                        }
                    }
                }, 90);
            }
        },
    
        switchArmor: function(newArmorSprite) {
            var count = 14, 
                value = false, 
                self = this;
        
            var toggle = function() {
                value = !value;
                return value;
            };
        
            if(newArmorSprite && newArmorSprite.id !== this.getSpriteName()) {
                if(this.isSwitchingArmor) {
                    clearInterval(blanking);
                }
            
                this.isSwitchingArmor = true;
                self.setSprite(newArmorSprite);
                self.setSpriteName(newArmorSprite.id);
                var blanking = setInterval(function() {
                    self.setVisible(toggle());

                    count -= 1;
                    if(count === 1) {
                        clearInterval(blanking);
                        self.isSwitchingArmor = false;
                    
                        if(self.switch_callback) {
                            self.switch_callback();
                        }
                    }
                }, 90);
            }
        },
        
        onArmorLoot: function(callback) {
            this.armorloot_callback = callback;
        },
    
        onSwitchItem: function(callback) {
            this.switch_callback = callback;
        },
        
        onInvincible: function(callback) {
            this.invincible_callback = callback;
        },

        startInvincibility: function() {
            var self = this;
        
            if(!this.invincible) {
                this.currentArmorSprite = this.getSprite();
                this.invincible = true;
                this.invincible_callback();      
            } else {
                // If the player already has invincibility, just reset its duration.
                if(this.invincibleTimeout) {
                    clearTimeout(this.invincibleTimeout);
                }
            }
        
            this.invincibleTimeout = setTimeout(function() {
                self.stopInvincibility();
                self.idle();
            }, 15000);
        },
    
        stopInvincibility: function() {
            this.invincible_callback();
            this.invincible = false;
        
            if(this.currentArmorSprite) {
                this.setSprite(this.currentArmorSprite);
                this.setSpriteName(this.currentArmorSprite.id);
                this.currentArmorSprite = null;
            }
            if(this.invincibleTimeout) {
                clearTimeout(this.invincibleTimeout);
            }
        },
        
        getPlayerClass: function() {
            return this.playerClass;
        },
        
        setPlayerClass: function(className) {
            this.playerClass = className;
        },
        
        getLevel: function() {
            return this.level;
        },
        
        setLevel: function(level) {
            this.level = level;
        },
        
        getXp: function() {
            return this.xp;
        },
        
        setXp: function(xp) {
            this.xp = xp;
        },
        
        getMaxXp: function() {
            return this.maxXp;
        },
        
        setMaxXp: function(maxXp) {
            this.maxXp = maxXp;
        },
        
        getClassProperties: function() {
            return Types.getClassProperties(this.playerClass);
        },
        
        canUseSkill: function(skillIndex) {
            var classProps = this.getClassProperties();
            if(!classProps || !classProps.skills || !classProps.skills[skillIndex]) {
                return false;
            }
            
            var cooldown = this.skillCooldowns[skillIndex] || 0;
            return Date.now() > cooldown;
        },
        
        setSkillCooldown: function(skillIndex) {
            var classProps = this.getClassProperties();
            if(classProps && classProps.skills && classProps.skills[skillIndex]) {
                var skill = classProps.skills[skillIndex];
                this.skillCooldowns[skillIndex] = Date.now() + skill.cooldown;
            }
        },
        
        getSkillCooldownRemaining: function(skillIndex) {
            var cooldown = this.skillCooldowns[skillIndex] || 0;
            var remaining = cooldown - Date.now();
            return Math.max(0, remaining);
        },
        
        canEquipItem: function(itemKind) {
            if(Types.isArmor(itemKind)) {
                return Types.canEquipArmor(this.playerClass, itemKind);
            } else if(Types.isWeapon(itemKind)) {
                return Types.canEquipWeapon(this.playerClass, itemKind);
            }
            return true;
        }
    });

    return Player;
});