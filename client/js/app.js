
define(['jquery', 'storage', 'shopdata'], function($, Storage, ShopData) {

    var App = Class.extend({
        init: function() {
            this.currentPage = 1;
            this.blinkInterval = null;
            this.previousState = null;
            this.isParchmentReady = true;
            this.ready = false;
            this.storage = new Storage();
            this.watchNameInputInterval = setInterval(this.toggleButton.bind(this), 100);
            this.$playButton = $('.play'),
            this.$playDiv = $('.play div');
        },
        
        setGame: function(game) {
            this.game = game;
            this.isMobile = this.game.renderer.mobile;
            this.isTablet = this.game.renderer.tablet;
            this.isDesktop = !(this.isMobile || this.isTablet);
            this.supportsWorkers = !!window.Worker;
            this.ready = true;
        },
    
        center: function() {
            window.scrollTo(0, 1);
        },
        
        canStartGame: function() {
            if(this.isDesktop) {
                return (this.game && this.game.map && this.game.map.isLoaded);
            } else {
                return this.game;
            }
        },
        
        tryStartingGame: function(username, starting_callback) {
            var self = this,
                $play = this.$playButton;
            
            if(username !== '') {
                if(!this.ready || !this.canStartGame()) {
                    if(!this.isMobile) {
                        // on desktop and tablets, add a spinner to the play button
                        $play.addClass('loading');
                    }
                    this.$playDiv.unbind('click');
                    var watchCanStart = setInterval(function() {
                        log.debug("waiting...");
                        if(self.canStartGame()) {
                            setTimeout(function() {
                                if(!self.isMobile) {
                                    $play.removeClass('loading');
                                }
                            }, 1500);
                            clearInterval(watchCanStart);
                            self.startGame(username, starting_callback);
                        }
                    }, 100);
                } else {
                    this.$playDiv.unbind('click');
                    this.startGame(username, starting_callback);
                }      
            }
        },
        
        startGame: function(username, starting_callback) {
            var self = this;
            
            if(starting_callback) {
                starting_callback();
            }
            this.hideIntro(function() {
                if(!self.isDesktop) {
                    // On mobile and tablet we load the map after the player has clicked
                    // on the PLAY button instead of loading it in a web worker.
                    self.game.loadMap();
                }
                self.start(username);
            });
        },

        start: function(username) {
            var self = this,
                firstTimePlaying = !self.storage.hasAlreadyPlayed();
            
            if(username && !this.game.started) {
                var optionsSet = false,
                    config = this.config;

                //>>includeStart("devHost", pragmas.devHost);
                if(config.local) {
                    log.debug("Starting game with local dev config.");
                    this.game.setServerOptions(config.local.host, config.local.port, username);
                } else {
                    log.debug("Starting game with default dev config.");
                    this.game.setServerOptions(config.dev.host, config.dev.port, username);
                }
                optionsSet = true;
                //>>includeEnd("devHost");
                
                //>>includeStart("prodHost", pragmas.prodHost);
                if(!optionsSet) {
                    log.debug("Starting game with build config.");
                    this.game.setServerOptions(config.build.host, config.build.port, username);
                }
                //>>includeEnd("prodHost");

                this.center();
                this.game.run(function() {
                    $('body').addClass('started');
                	if(firstTimePlaying) {
                	    self.toggleInstructions();
                	}
            	});
            }
        },

        setMouseCoordinates: function(event) {
            var gamePos = $('#container').offset(),
                scale = this.game.renderer.getScaleFactor(),
                width = this.game.renderer.getWidth(),
                height = this.game.renderer.getHeight(),
                mouse = this.game.mouse;

            mouse.x = event.pageX - gamePos.left - (this.isMobile ? 0 : 5 * scale);
        	mouse.y = event.pageY - gamePos.top - (this.isMobile ? 0 : 7 * scale);

        	if(mouse.x <= 0) {
        	    mouse.x = 0;
        	} else if(mouse.x >= width) {
        	    mouse.x = width - 1;
        	}

        	if(mouse.y <= 0) {
        	    mouse.y = 0;
        	} else if(mouse.y >= height) {
        	    mouse.y = height - 1;
        	}
        },

        initHealthBar: function() {
            var scale = this.game.renderer.getScaleFactor(),
                healthMaxWidth = $("#healthbar").width() - (12 * scale);

        	this.game.onPlayerHealthChange(function(hp, maxHp) {
        	    var barWidth = Math.round((healthMaxWidth / maxHp) * (hp > 0 ? hp : 0));
        	    $("#hitpoints").css('width', barWidth + "px");
        	});

        	this.game.onPlayerHurt(this.blinkHealthBar.bind(this));
        },

        blinkHealthBar: function() {
            var $hitpoints = $('#hitpoints');

            $hitpoints.addClass('white');
            setTimeout(function() {
                $hitpoints.removeClass('white');
            }, 500)
        },

        toggleButton: function() {
            var name = $('#parchment input').val(),
                $play = $('#createcharacter .play');
    
            if(name && name.length > 0) {
                $play.removeClass('disabled');
                $('#character').removeClass('disabled');
            } else {
                $play.addClass('disabled');
                $('#character').addClass('disabled');
            }
        },

        hideIntro: function(hidden_callback) {
            clearInterval(this.watchNameInputInterval);
            $('body').removeClass('intro');
            setTimeout(function() {
                $('body').addClass('game');
                hidden_callback();
            }, 1000);
        },

        showChat: function() {
            if(this.game.started) {
                $('#chatbox').addClass('active');
                $('#chatinput').focus();
                $('#chatbutton').addClass('active');
            }
        },

        hideChat: function() {
            if(this.game.started) {
                $('#chatbox').removeClass('active');
                $('#chatinput').blur();
                $('#chatbutton').removeClass('active');
            }
        },

        toggleInstructions: function() {
            if($('#achievements').hasClass('active')) {
        	    this.toggleAchievements();
        	    $('#achievementsbutton').removeClass('active');
        	}
            $('#instructions').toggleClass('active');
        },

        toggleAchievements: function() {
        	if($('#instructions').hasClass('active')) {
        	    this.toggleInstructions();
        	    $('#helpbutton').removeClass('active');
        	}
        	if($('#shop').hasClass('active')) {
        	    this.toggleShop();
        	    $('#shopbutton').removeClass('active');
        	}
            this.resetPage();
            $('#achievements').toggleClass('active');
        },

        resetPage: function() {
            var self = this,
                $achievements = $('#achievements');

            if($achievements.hasClass('active')) {
                $achievements.bind(TRANSITIONEND, function() {
                    $achievements.removeClass('page' + self.currentPage).addClass('page1');
                    self.currentPage = 1;
                    $achievements.unbind(TRANSITIONEND);
                });
            }
        },

        initEquipmentIcons: function() {
            var scale = this.game.renderer.getScaleFactor();
            var getIconPath = function(spriteName) {
                    return 'img/'+ scale +'/item-' + spriteName + '.png';
                },
                weapon = this.game.player.getWeaponName(),
                armor = this.game.player.getSpriteName(),
                weaponPath = getIconPath(weapon),
                armorPath = getIconPath(armor);

            $('#weapon').css('background-image', 'url("' + weaponPath + '")');
            if(armor !== 'firefox') {
                $('#armor').css('background-image', 'url("' + armorPath + '")');
            }
        },

        hideWindows: function() {
            if($('#achievements').hasClass('active')) {
        	    this.toggleAchievements();
        	    $('#achievementsbutton').removeClass('active');
        	}
        	if($('#shop').hasClass('active')) {
        	    this.toggleShop();
        	    $('#shopbutton').removeClass('active');
        	}
        	if($('#instructions').hasClass('active')) {
        	    this.toggleInstructions();
        	    $('#helpbutton').removeClass('active');
        	}
        	if($('body').hasClass('credits')) {
        	    this.closeInGameCredits();
        	}
        	if($('body').hasClass('about')) {
        	    this.closeInGameAbout();
        	}
        },

        showAchievementNotification: function(id, name) {
            var $notif = $('#achievement-notification'),
                $name = $notif.find('.name'),
                $button = $('#achievementsbutton');

            $notif.removeClass().addClass('active achievement' + id);
            $name.text(name);
            if(this.game.storage.getAchievementCount() === 1) {
                this.blinkInterval = setInterval(function() {
                    $button.toggleClass('blink');
                }, 500);
            }
            setTimeout(function() {
                $notif.removeClass('active');
                $button.removeClass('blink');
            }, 5000);
        },

        displayUnlockedAchievement: function(id) {
            var $achievement = $('#achievements li.achievement' + id);

            var achievement = this.game.getAchievementById(id);
            if(achievement && achievement.hidden) {
                this.setAchievementData($achievement, achievement.name, achievement.desc);
            }
            $achievement.addClass('unlocked');
        },

        unlockAchievement: function(id, name) {
            this.showAchievementNotification(id, name);
            this.displayUnlockedAchievement(id);

            var nb = parseInt($('#unlocked-achievements').text());
            $('#unlocked-achievements').text(nb + 1);
        },

        initAchievementList: function(achievements) {
            var self = this,
                $lists = $('#lists'),
                $page = $('#page-tmpl'),
                $achievement = $('#achievement-tmpl'),
                page = 0,
                count = 0,
                $p = null;

            _.each(achievements, function(achievement) {
                count++;
    
                var $a = $achievement.clone();
                $a.removeAttr('id');
                $a.addClass('achievement'+count);
                if(!achievement.hidden) {
                    self.setAchievementData($a, achievement.name, achievement.desc);
                }
                $a.find('.twitter').attr('href', 'http://twitter.com/share?url=http%3A%2F%2Fbrowserquest.mozilla.org&text=I%20unlocked%20the%20%27'+ achievement.name +'%27%20achievement%20on%20Mozilla%27s%20%23BrowserQuest%21&related=glecollinet:Creators%20of%20BrowserQuest%2Cwhatthefranck');
                $a.show();
                $a.find('a').click(function() {
                     var url = $(this).attr('href');

                    self.openPopup('twitter', url);
                    return false;
                });
    
                if((count - 1) % 4 === 0) {
                    page++;
                    $p = $page.clone();
                    $p.attr('id', 'page'+page);
                    $p.show();
                    $lists.append($p);
                }
                $p.append($a);
            });

            $('#total-achievements').text($('#achievements').find('li').length);
        },

        initUnlockedAchievements: function(ids) {
            var self = this;
            
            _.each(ids, function(id) {
                self.displayUnlockedAchievement(id);
            });
            $('#unlocked-achievements').text(ids.length);
        },

        setAchievementData: function($el, name, desc) {
            $el.find('.achievement-name').html(name);
            $el.find('.achievement-description').html(desc);
        },

        toggleCredits: function() {
            var currentState = $('#parchment').attr('class');

            if(this.game.started) {
                $('#parchment').removeClass().addClass('credits');
                
                $('body').toggleClass('credits');
                    
                if(!this.game.player) {
                    $('body').toggleClass('death');
                }
                if($('body').hasClass('about')) {
                    this.closeInGameAbout();
                    $('#helpbutton').removeClass('active');
                }
            } else {
                if(currentState !== 'animate') {
                    if(currentState === 'credits') {
                        this.animateParchment(currentState, this.previousState);
                    } else {
            	        this.animateParchment(currentState, 'credits');
            	        this.previousState = currentState;
            	    }
                }
            }
        },
        
        toggleAbout: function() {
            var currentState = $('#parchment').attr('class');

            if(this.game.started) {
                $('#parchment').removeClass().addClass('about');
                $('body').toggleClass('about');
                if(!this.game.player) {
                    $('body').toggleClass('death');
                }
                if($('body').hasClass('credits')) {
                    this.closeInGameCredits();
                }
            } else {
                if(currentState !== 'animate') {
                    if(currentState === 'about') {
                        if(localStorage && localStorage.data) {
                            this.animateParchment(currentState, 'loadcharacter');
                        } else {
                            this.animateParchment(currentState, 'createcharacter');
                        }
                    } else {
            	        this.animateParchment(currentState, 'about');
            	        this.previousState = currentState;
            	    }
                }
            }
        },

        closeInGameCredits: function() {
            $('body').removeClass('credits');
            $('#parchment').removeClass('credits');
            if(!this.game.player) {
                $('body').addClass('death');
            }
        },
        
        closeInGameAbout: function() {
            $('body').removeClass('about');
            $('#parchment').removeClass('about');
            if(!this.game.player) {
                $('body').addClass('death');
            }
            $('#helpbutton').removeClass('active');
        },
        
        togglePopulationInfo: function() {
            $('#population').toggleClass('visible');
        },

        openPopup: function(type, url) {
            var h = $(window).height(),
                w = $(window).width(),
                popupHeight,
                popupWidth,
                top,
                left;

            switch(type) {
                case 'twitter':
                    popupHeight = 450;
                    popupWidth = 550;
                    break;
                case 'facebook':
                    popupHeight = 400;
                    popupWidth = 580;
                    break;
            }

            top = (h / 2) - (popupHeight / 2);
            left = (w / 2) - (popupWidth / 2);

        	newwindow = window.open(url,'name','height=' + popupHeight + ',width=' + popupWidth + ',top=' + top + ',left=' + left);
        	if (window.focus) {newwindow.focus()}
        },

        animateParchment: function(origin, destination) {
            var self = this,
                $parchment = $('#parchment'),
                duration = 1;

            if(this.isMobile) {
                $parchment.removeClass(origin).addClass(destination);
            } else {
                if(this.isParchmentReady) {
                    if(this.isTablet) {
                        duration = 0;
                    }
                    this.isParchmentReady = !this.isParchmentReady;
        
                    $parchment.toggleClass('animate');
                    $parchment.removeClass(origin);

                    setTimeout(function() {
                        $('#parchment').toggleClass('animate');
                        $parchment.addClass(destination);
                    }, duration * 1000);
        
                    setTimeout(function() {
                        self.isParchmentReady = !self.isParchmentReady;
                    }, duration * 1000);
        	    }
            }
        },

        animateMessages: function() {
            var $messages = $('#notifications div');

            $messages.addClass('top');
        },

        resetMessagesPosition: function() {
            var message = $('#message2').text();

            $('#notifications div').removeClass('top');
            $('#message2').text('');
            $('#message1').text(message);
        },

        showMessage: function(message) {
            var $wrapper = $('#notifications div'),
                $message = $('#notifications #message2');

            this.animateMessages();
            $message.text(message);
            if(this.messageTimer) {
                this.resetMessageTimer();
            }

            this.messageTimer = setTimeout(function() {
                    $wrapper.addClass('top');
            }, 5000);
        },

        resetMessageTimer: function() {
            clearTimeout(this.messageTimer);
        },
        
        toggleShop: function() {
            if($('#instructions').hasClass('active')) {
                this.toggleInstructions();
                $('#helpbutton').removeClass('active');
            }
            if($('#achievements').hasClass('active')) {
                this.toggleAchievements();
                $('#achievementsbutton').removeClass('active');
            }
            this.resetShopPage();
            $('#shop').toggleClass('active');
            if($('#shop').hasClass('active')) {
                this.storage.initOwnedItems();
                this.updateGoldDisplay();
                this.initShopList();
            }
        },
        
        resetShopPage: function() {
            var self = this,
                $shop = $('#shop');
            
            if($shop.hasClass('active')) {
                $shop.bind(TRANSITIONEND, function() {
                    $shop.removeClass('page' + self.currentShopPage).addClass('page1');
                    self.currentShopPage = 1;
                    $shop.unbind(TRANSITIONEND);
                });
            }
        },
        
        updateGoldDisplay: function() {
            var gold = this.storage.getGold();
            $('#gold-amount').text(gold);
        },
        
        initShopList: function() {
            var self = this;
            this.currentShopCategory = 'weapons';
            this.currentShopPage = 1;
            
            $('.shop-tab').click(function() {
                var category = $(this).data('category');
                $('.shop-tab').removeClass('active');
                $(this).addClass('active');
                self.currentShopCategory = category;
                self.currentShopPage = 1;
                self.loadShopCategory(category);
            });
            
            $('#shop-previous').click(function() {
                self.shopPreviousPage();
            });
            
            $('#shop-next').click(function() {
                self.shopNextPage();
            });
            
            this.loadShopCategory('weapons');
        },
        
        loadShopCategory: function(category) {
            var self = this,
                $itemsContainer = $('#shop-items'),
                $pageTmpl = $('#page-tmpl'),
                $itemTmpl = $('#shop-item-tmpl'),
                items = [],
                page = 0,
                count = 0,
                $p = null;
            
            $itemsContainer.empty();
            
            if(category === 'inventory') {
                items = this.getInventoryItems();
            } else {
                items = ShopData[category] || [];
            }
            
            _.each(items, function(item) {
                count++;
                var $item = $itemTmpl.clone();
                $item.removeAttr('id');
                $item.addClass('shop-item');
                $item.data('item-id', item.id);
                $item.data('item-type', item.type);
                
                self.setShopItemData($item, item, category);
                
                $item.show();
                $item.find('.buy-button').click(function(e) {
                    e.stopPropagation();
                    var itemId = $(this).closest('.shop-item').data('item-id');
                    self.buyItem(itemId);
                });
                
                $item.find('.equip-button').click(function(e) {
                    e.stopPropagation();
                    var itemId = $(this).closest('.shop-item').data('item-id');
                    var itemType = $(this).closest('.shop-item').data('item-type');
                    self.equipItem(itemType, itemId);
                });
                
                if((count - 1) % 4 === 0) {
                    page++;
                    $p = $pageTmpl.clone();
                    $p.attr('id', 'shop-page' + page);
                    $p.show();
                    $itemsContainer.append($p);
                }
                $p.append($item);
            });
            
            this.updateShopNavigation(items.length);
        },
        
        getInventoryItems: function() {
            var self = this,
                ownedIds = this.storage.getOwnedItems(),
                inventoryItems = [];
            
            _.each(ownedIds, function(id) {
                var item = ShopData.getItemById(id);
                if(item) {
                    inventoryItems.push(item);
                }
            });
            
            return inventoryItems;
        },
        
        setShopItemData: function($el, item, category) {
            var self = this,
                owned = this.storage.ownsItem(item.id),
                equippedId = this.storage.getEquippedItem(item.type);
            
            $el.find('.shop-item-name').html(item.name);
            $el.find('.shop-item-desc').html(item.description);
            $el.find('.shop-item-stats').html(this.getItemStatsText(item));
            $el.find('.shop-price-amount').html(item.price);
            
            var $buyBtn = $el.find('.buy-button');
            var $equipBtn = $el.find('.equip-button');
            var $ownedStatus = $el.find('.shop-status.owned');
            var $equippedStatus = $el.find('.shop-status.equipped');
            
            $buyBtn.hide();
            $equipBtn.hide();
            $ownedStatus.hide();
            $equippedStatus.hide();
            
            if(owned) {
                if(item.id === equippedId) {
                    $equippedStatus.show();
                } else {
                    $ownedStatus.show();
                    $equipBtn.show();
                }
            } else if(item.price > 0) {
                $buyBtn.show();
                if(!this.storage.hasEnoughGold(item.price)) {
                    $buyBtn.prop('disabled', true);
                }
            } else {
                $ownedStatus.show();
            }
        },
        
        getItemStatsText: function(item) {
            var stats = [];
            if(item.attack) stats.push('+' + item.attack + ' Attack');
            if(item.defense) stats.push('+' + item.defense + ' Defense');
            if(item.maxHp) stats.push('+' + item.maxHp + ' HP');
            if(item.speed) stats.push('+' + item.speed + '% Speed');
            if(item.attackBonus) stats.push('+' + item.attackBonus + ' Attack');
            if(item.defenseBonus) stats.push('+' + item.defenseBonus + ' Defense');
            if(item.hpBonus) stats.push('+' + item.hpBonus + ' HP');
            return stats.join(', ');
        },
        
        buyItem: function(itemId) {
            var self = this,
                item = ShopData.getItemById(itemId);
            
            if(!item) {
                this.showMessage('Item not found!');
                return;
            }
            
            if(this.storage.ownsItem(itemId)) {
                this.showMessage('You already own this item!');
                return;
            }
            
            if(!this.storage.hasEnoughGold(item.price)) {
                this.showMessage('Not enough gold!');
                return;
            }
            
            if(this.storage.spendGold(item.price)) {
                this.storage.addOwnedItem(itemId);
                this.updateGoldDisplay();
                this.showMessage('Purchased ' + item.name + '!');
                this.loadShopCategory(this.currentShopCategory);
            }
        },
        
        equipItem: function(slot, itemId) {
            var self = this,
                item = ShopData.getItemById(itemId);
            
            if(!item) {
                this.showMessage('Item not found!');
                return;
            }
            
            if(!this.storage.ownsItem(itemId)) {
                this.showMessage('You don\'t own this item!');
                return;
            }
            
            if(this.storage.equipItem(slot, itemId)) {
                this.showMessage('Equipped ' + item.name + '!');
                this.applyEquipmentToPlayer(slot, item);
                this.loadShopCategory(this.currentShopCategory);
            }
        },
        
        applyEquipmentToPlayer: function(slot, item) {
            var self = this;
            
            if(!this.game || !this.game.player) return;
            
            if(slot === 'weapon') {
                var weaponName = item.sprite.replace('item-', '');
                this.game.player.setWeaponName(weaponName);
                this.game.storage.setPlayerWeapon(weaponName);
            } else if(slot === 'armor') {
                var armorName = item.sprite.replace('item-', '');
                var armorSprite = this.game.sprites[armorName];
                if(armorSprite) {
                    this.game.player.setSprite(armorSprite);
                    this.game.storage.setPlayerArmor(armorName);
                }
            } else if(slot === 'skin') {
                var skinName = item.sprite;
                var skinSprite = this.game.sprites[skinName];
                if(skinSprite) {
                    this.game.player.setSprite(skinSprite);
                }
            }
            
            if(this.equipment_callback) {
                this.equipment_callback();
            }
        },
        
        shopPreviousPage: function() {
            var $shop = $('#shop');
            if(this.currentShopPage === 1) {
                return false;
            } else {
                this.currentShopPage -= 1;
                $shop.removeClass().addClass('active page' + this.currentShopPage);
            }
        },
        
        shopNextPage: function() {
            var $shop = $('#shop'),
                $items = $('#shop-items'),
                nbPages = $items.children('ul').length;
            
            if(this.currentShopPage === nbPages) {
                return false;
            } else {
                this.currentShopPage += 1;
                $shop.removeClass().addClass('active page' + this.currentShopPage);
            }
        },
        
        updateShopNavigation: function(items) {
            var $items = $('#shop-items'),
                nbPages = $items.children('ul').length;
            
            $('#shop-previous').toggle(nbPages > 1 && this.currentShopPage > 1);
            $('#shop-next').toggle(nbPages > 1 && this.currentShopPage < nbPages);
        },
        
        resizeUi: function() {
            if(this.game) {
                if(this.game.started) {
                    this.game.resize();
                    this.initHealthBar();
                    this.game.updateBars();
                } else {
                    var newScale = this.game.renderer.getScaleFactor();
                    this.game.renderer.rescale(newScale);
                }
            } 
        }
    });

    return App;
});