# ZScripter built-in cheat menu for Pokemon Essentials v19+ (Ruby 3.1.3).
# Original implementation for ZRGSS.

if Object.const_defined?("GameData") || Object.const_defined?("PBItems")
  module ZScripterCheat
    module EssentialsModern
      if Object.const_defined?("PokemonMartScreen")
        class FreeMartAdapter < PokemonMartAdapter
          def getPrice(item, selling = false)
            0
          end
        end

        if Object.const_defined?("PokemonMart_Scene")
          class FreeMartScene < PokemonMart_Scene
          end
        elsif Object.const_defined?("PokemonMartScene")
          class FreeMartScene < PokemonMartScene
          end
        end

        class FreeMartScreen < PokemonMartScreen
        end
      end

      def self.active_trainer
        return $Trainer if $Trainer
        return $player if defined?($player) && $player
        nil
      end

      def self.collect_items
        list = []
        if Object.const_defined?("GameData") && GameData.const_defined?("Item")
          GameData::Item.each do |item|
            next if item.nil?
            name = item.respond_to?(:name) ? item.name : nil
            next if name.nil? || name.empty?
            list.push(item.id)
          end
        elsif Object.const_defined?("PBItems")
          upper = PBItems.respond_to?(:maxValue) ? PBItems.maxValue : PBItems.getCount
          i = 0
          while i <= upper
            name = PBItems.getName(i)
            list.push(i) if name && !name.empty?
            i += 1
          end
        end
        list
      end

      def self.open_item_mart
        return unless Object.const_defined?("PokemonMartScreen")
        return unless const_defined?("FreeMartScreen") && const_defined?("FreeMartScene")
        stock = collect_items
        return if stock.empty?
        adapter = FreeMartAdapter.new
        scene = FreeMartScene.new
        screen = FreeMartScreen.new(scene, stock, adapter)
        screen.pbBuyScreen
        pbScrollMap(-6, -5, -5) if respond_to?(:pbScrollMap, true)
      end

      def self.heal_party
        trainer = active_trainer
        return unless trainer && trainer.respond_to?(:party) && trainer.party
        trainer.party.each do |pkmn|
          pkmn.heal if pkmn && pkmn.respond_to?(:heal)
        end
      end

      def self.open_menu
        return if @menu_open
        @menu_open = true
        viewport = Viewport.new(0, 0, Graphics.width, Graphics.height)
        viewport.z = 99999
        wtw_label = $wtw ? "Disable WTW" : "Enable WTW"
        cmd_win = Window_CommandPokemon.new(["Get Items", "Heal Party", wtw_label, "Cancel"])
        cmd_win.viewport = viewport
        cmd_win.width = 160
        cmd_win.x = 0
        cmd_win.y = 0
        cmd_win.visible = true
        cmd_win.active = true
        begin
          loop do
            Graphics.update
            Input.update
            cmd_win.update
            if Input.trigger?(Input::B)
              break
            elsif Input.trigger?(Input::C)
              case cmd_win.index
              when 0
                cmd_win.visible = false
                cmd_win.active = false
                open_item_mart
                break
              when 1
                heal_party
                break
              when 2
                $wtw = !$wtw
                break
              else
                break
              end
            end
          end
        ensure
          cmd_win.dispose if cmd_win && !cmd_win.disposed?
          viewport.dispose if viewport && !viewport.disposed?
          @menu_open = false
        end
      end

      def self.step_target(x, y, direction)
        nx = x + (direction == 6 ? 1 : direction == 4 ? -1 : 0)
        ny = y + (direction == 2 ? 1 : direction == 8 ? -1 : 0)
        [nx, ny]
      end
    end
  end

  class Game_Player
    if method_defined?(:passable?) && !method_defined?(:zscripter_cheat_orig_passable?)
      alias zscripter_cheat_orig_passable? passable?
      def passable?(x, y, d, strict = false, ignore_events = false, ignore_follower = false)
        if $wtw
          nx, ny = ZScripterCheat::EssentialsModern.step_target(x, y, d)
          return $game_map ? $game_map.valid?(nx, ny) : true
        end
        arity = method(:zscripter_cheat_orig_passable?).arity
        if arity == 3
          zscripter_cheat_orig_passable?(x, y, d)
        elsif arity == 4
          zscripter_cheat_orig_passable?(x, y, d, strict)
        elsif arity == 5
          zscripter_cheat_orig_passable?(x, y, d, strict, ignore_events)
        else
          begin
            zscripter_cheat_orig_passable?(x, y, d, strict, ignore_events, ignore_follower)
          rescue ArgumentError
            begin
              zscripter_cheat_orig_passable?(x, y, d, strict)
            rescue ArgumentError
              zscripter_cheat_orig_passable?(x, y, d)
            end
          end
        end
      end
    end

    unless method_defined?(:zscripter_cheat_orig_update)
      alias zscripter_cheat_orig_update update
      def update
        if (Input.triggerex?(Input::F8) or Input.trigger?(Input::F8)) and $CHEATS
          $game_temp.menu_calling = false if $game_temp && $game_temp.respond_to?(:menu_calling=)
          $game_temp.in_menu = true if $game_temp && $game_temp.respond_to?(:in_menu=)
          begin
            ZScripterCheat::EssentialsModern.open_menu
          ensure
            $game_temp.in_menu = false if $game_temp && $game_temp.respond_to?(:in_menu=)
          end
        end
        zscripter_cheat_orig_update
      end
    end
  end

  class Scene_Map
    if method_defined?(:updateMaps) && !method_defined?(:zscripter_cheat_orig_updateMaps)
      alias zscripter_cheat_orig_updateMaps updateMaps
      def updateMaps
        if (Input.triggerex?(Input::F8) or Input.trigger?(Input::F8)) and $CHEATS
          $game_temp.menu_calling = false if $game_temp && $game_temp.respond_to?(:menu_calling=)
          $game_temp.in_menu = true if $game_temp && $game_temp.respond_to?(:in_menu=)
          $game_player.straighten if $game_player && $game_player.respond_to?(:straighten)
          $game_map.update if $game_map && $game_map.respond_to?(:update)
          begin
            ZScripterCheat::EssentialsModern.open_menu
          ensure
            $game_temp.in_menu = false if $game_temp && $game_temp.respond_to?(:in_menu=)
          end
        end
        zscripter_cheat_orig_updateMaps
      end
    end
  end
end
