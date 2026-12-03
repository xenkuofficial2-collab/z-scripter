# ZScripter built-in cheat menu for RGSS1 (RPG Maker XP & Pokemon Essentials < v19).
# Original implementation for ZRGSS.

System.puts("Cheats are enabled") if $CHEATS

if $PokemonSystem.nil?
  # Standard RPG Maker XP path.
  if !defined?(Window_Selectable) && defined?(Window_DrawableCommand)
    class Window_Selectable < Window_DrawableCommand
    end
  end

  module ZScripterCheat
    module XP
      MAX_ITEM_COUNT = 99
      DEFAULT_MAX_GOLD = 9999999

      LEVEL_OPTIONS = [
        ["1 Level",   1],
        ["5 Level",   5],
        ["10 Level",  10],
        ["100 Level", 100]
      ]

      GOLD_OPTIONS = [
        ["100 G",  100],
        ["1K G",   1000],
        ["10K G",  10000],
        ["100K G", 100000],
        ["1M G",   1000000]
      ]

      def self.launch
        $scene = MenuScene.new
      end

      def self.play_se(kind)
        return unless $game_system && $data_system
        se = case kind
             when :decision then $data_system.decision_se
             when :cancel   then $data_system.cancel_se
             when :buzzer   then $data_system.buzzer_se
             when :shop     then $data_system.shop_se
             else nil
             end
        $game_system.se_play(se) if se
      end

      def self.held_count(entry)
        return 0 unless $game_party && entry
        if defined?(RPG::Item) && entry.is_a?(RPG::Item)
          $game_party.item_number(entry.id)
        elsif defined?(RPG::Weapon) && entry.is_a?(RPG::Weapon)
          $game_party.weapon_number(entry.id)
        elsif defined?(RPG::Armor) && entry.is_a?(RPG::Armor)
          $game_party.armor_number(entry.id)
        else
          0
        end
      end

      def self.grant_entry(entry, count)
        return unless $game_party && entry && count > 0
        if defined?(RPG::Item) && entry.is_a?(RPG::Item)
          $game_party.gain_item(entry.id, count)
        elsif defined?(RPG::Weapon) && entry.is_a?(RPG::Weapon)
          $game_party.gain_weapon(entry.id, count)
        elsif defined?(RPG::Armor) && entry.is_a?(RPG::Armor)
          $game_party.gain_armor(entry.id, count)
        end
      end

      def self.all_catalog_entries
        entries = []
        [$data_items, $data_weapons, $data_armors].each do |table|
          next unless table
          table.each do |entry|
            next if entry.nil?
            next if entry.name.nil? || entry.name.empty?
            entries.push(entry)
          end
        end
        entries
      end

      def self.grant_levels(steps)
        return unless $game_party && $game_party.actors
        hero = $game_party.actors[0]
        return unless hero
        hero.level += steps
      end

      def self.grant_gold(amount)
        return unless $game_party
        cap = $game_party.respond_to?(:max_gold) ? $game_party.max_gold : DEFAULT_MAX_GOLD
        room = cap - $game_party.gold
        delta = room > amount ? amount : room
        $game_party.gain_gold(delta) if delta > 0
      end

      class CatalogWindow < Window_Selectable
        def initialize
          super(0, 128, 368, 352)
          @column_max = 1
          refresh
          self.index = 0
        end

        def current_entry
          @entries && self.index >= 0 ? @entries[self.index] : nil
        end

        def refresh
          if self.contents != nil
            self.contents.dispose
            self.contents = nil
          end
          @entries = XP.all_catalog_entries
          @item_max = @entries.size
          if @item_max > 0
            self.contents = Bitmap.new(width - 32, row_max * 32)
            @item_max.times { |idx| draw_item(idx) }
          end
        end

        def draw_item(idx)
          entry = @entries[idx]
          return unless entry
          held = XP.held_count(entry)
          allowed = held < MAX_ITEM_COUNT
          y = idx * 32
          self.contents.fill_rect(Rect.new(4, y, self.width - 40, 32), Color.new(0, 0, 0, 0))
          self.contents.font.color = allowed ? normal_color : disabled_color
          if defined?(RPG::Cache) && entry.respond_to?(:icon_name) && entry.icon_name && !entry.icon_name.empty?
            begin
              icon = RPG::Cache.icon(entry.icon_name)
              self.contents.blt(4, y + 4, icon, Rect.new(0, 0, 24, 24), allowed ? 255 : 128)
            rescue StandardError
            end
          end
          self.contents.draw_text(32, y, 212, 32, entry.name, 0)
          self.contents.draw_text(244, y, 88, 32, entry.price.to_s, 2)
        end
      end

      class MenuScene
        def main
          setup_backdrop
          setup_windows
          Graphics.transition
          loop do
            Graphics.update
            Input.update
            update
            break if $scene != self
          end
          Graphics.freeze
          teardown
        end

        def setup_backdrop
          @backdrop = nil
          if Graphics.respond_to?(:poke_snap_to_bitmap)
            begin
              snap = Graphics.poke_snap_to_bitmap
              if snap
                @backdrop = Sprite.new
                @backdrop.bitmap = snap
              end
            rescue StandardError
              @backdrop = nil
            end
          end
        end

        def setup_windows
          @main_win = Window_Command.new(160, ["Level Up", "Gain Gold", "Get Items", "Cancel"])
          @level_win = Window_Command.new(160, LEVEL_OPTIONS.map { |p| p[0] } + ["Cancel"])
          @gold_win = Window_Command.new(160, GOLD_OPTIONS.map { |p| p[0] } + ["Cancel"])
          @catalog_win = CatalogWindow.new
          @qty_win = Window_ShopNumber.new
          activate_panel(:main)
        end

        def teardown
          [@main_win, @level_win, @gold_win, @catalog_win, @qty_win].each do |win|
            win.dispose if win && !win.disposed?
          end
          if @backdrop && !@backdrop.disposed?
            @backdrop.bitmap.dispose if @backdrop.bitmap && !@backdrop.bitmap.disposed?
            @backdrop.dispose
          end
        end

        def activate_panel(panel)
          @mode = panel
          panels = {
            :main    => @main_win,
            :level   => @level_win,
            :gold    => @gold_win,
            :catalog => @catalog_win,
            :qty     => @qty_win
          }
          panels.each do |key, win|
            selected = (key == panel)
            win.visible = selected
            win.active = selected
          end
        end

        def update
          case @mode
          when :main
            @main_win.update
            handle_main_input
          when :level
            @level_win.update
            handle_level_input
          when :gold
            @gold_win.update
            handle_gold_input
          when :catalog
            @catalog_win.update
            handle_catalog_input
          when :qty
            @qty_win.update
            handle_qty_input
          end
        end

        def handle_main_input
          if Input.trigger?(Input::B)
            XP.play_se(:cancel)
            $scene = Scene_Map.new
          elsif Input.trigger?(Input::C)
            case @main_win.index
            when 0
              XP.play_se(:decision)
              @level_win.index = 0
              activate_panel(:level)
            when 1
              XP.play_se(:decision)
              @gold_win.index = 0
              activate_panel(:gold)
            when 2
              XP.play_se(:decision)
              @catalog_win.refresh
              activate_panel(:catalog)
            else
              XP.play_se(:cancel)
              $scene = Scene_Map.new
            end
          end
        end

        def handle_level_input
          if Input.trigger?(Input::B)
            XP.play_se(:cancel)
            activate_panel(:main)
          elsif Input.trigger?(Input::C)
            idx = @level_win.index
            if idx >= 0 && idx < LEVEL_OPTIONS.size
              XP.play_se(:decision)
              XP.grant_levels(LEVEL_OPTIONS[idx][1])
              $scene = Scene_Map.new
            else
              XP.play_se(:cancel)
              activate_panel(:main)
            end
          end
        end

        def handle_gold_input
          if Input.trigger?(Input::B)
            XP.play_se(:cancel)
            activate_panel(:main)
          elsif Input.trigger?(Input::C)
            idx = @gold_win.index
            if idx >= 0 && idx < GOLD_OPTIONS.size
              XP.play_se(:decision)
              XP.grant_gold(GOLD_OPTIONS[idx][1])
              $scene = Scene_Map.new
            else
              XP.play_se(:cancel)
              activate_panel(:main)
            end
          end
        end

        def handle_catalog_input
          if Input.trigger?(Input::B)
            XP.play_se(:cancel)
            $scene = Scene_Map.new
          elsif Input.trigger?(Input::C)
            entry = @catalog_win.current_entry
            if entry.nil?
              XP.play_se(:buzzer)
              return
            end
            remaining = MAX_ITEM_COUNT - XP.held_count(entry)
            if remaining <= 0
              XP.play_se(:buzzer)
              return
            end
            XP.play_se(:decision)
            @selected_entry = entry
            @qty_win.set(entry, remaining, 0)
            activate_panel(:qty)
          end
        end

        def handle_qty_input
          if Input.trigger?(Input::B)
            XP.play_se(:cancel)
            activate_panel(:catalog)
          elsif Input.trigger?(Input::C)
            XP.play_se(:shop)
            XP.grant_entry(@selected_entry, @qty_win.number)
            @catalog_win.refresh
            activate_panel(:catalog)
          end
        end
      end
    end
  end

  class Scene_Map
    unless method_defined?(:zscripter_cheat_orig_update)
      alias zscripter_cheat_orig_update update
      def update
        zscripter_cheat_orig_update
        if (Input.triggerex?(Input::F8) or Input.trigger?(Input::F8)) and $CHEATS
          ZScripterCheat::XP.launch
        end
      end
    end
  end

  class Game_Player
    unless method_defined?(:zscripter_cheat_orig_update)
      alias zscripter_cheat_orig_update update
      def update
        zscripter_cheat_orig_update
        if (Input.triggerex?(Input::F8) or Input.trigger?(Input::F8)) and $CHEATS
          ZScripterCheat::XP.launch
        end
      end
    end
  end
else
  # Pokemon Essentials (< v19) on RGSS1 path.
  module ZScripterCheat
    module EssentialsLegacy
      class FreeMartAdapter
        def getMoney
          $Trainer.money
        end

        def getMoneyFormatted
          val = getMoney
          sprintf("$%s", val.respond_to?(:to_s_formatted) ? val.to_s_formatted : val.to_s)
        end

        def setMoney(value)
          $Trainer.money = value
        end

        def getInventory
          $PokemonBag
        end

        def getPrice(item, selling = false)
          0
        end

        def getItemIcon(item)
          begin
            return pbItemIconFile(item) if respond_to?(:pbItemIconFile, true)
          rescue StandardError
          end
          return "Graphics/Icons/itemBack" unless item
          sprintf("Graphics/Icons/item%03d", item)
        end

        def getItemIconRect(item)
          Rect.new(0, 0, 48, 48)
        end

        def getDisplayName(item)
          label = PBItems.getName(item)
          if defined?(ITEMPOCKET) && $ItemData && $ItemData[item]
            pocket = $ItemData[item][ITEMPOCKET]
            if pocket == 3 && defined?(ITEMMACHINE) && defined?(PBMoves)
              move_id = $ItemData[item][ITEMMACHINE]
              label = sprintf("%s %s", label, PBMoves.getName(move_id))
            elsif pocket == 4 && defined?(PBItems)
              berry_no = nil
              if respond_to?(:pbGetBerryNumber, true)
                berry_no = pbGetBerryNumber(item)
              elsif PBItems.const_defined?(:CHERIBERRY)
                berry_no = item - PBItems::CHERIBERRY + 1
              end
              label = sprintf("No%02d %s", berry_no, label) if berry_no && berry_no > 0
            end
          end
          label
        end

        def getName(item)
          PBItems.getName(item)
        end

        def getDisplayPrice(item, selling = false)
          "$0"
        end

        def getDescription(item)
          return "" unless item
          return pbGetMessage(MessageTypes::ItemDescriptions, item) if respond_to?(:pbGetMessage, true) && defined?(MessageTypes)
          ""
        end

        def addItem(item)
          $PokemonBag.pbStoreItem(item)
        end

        def getQuantity(item)
          $PokemonBag.pbQuantity(item)
        end

        def canSell?(item)
          false
        end

        def showQuantity?(item)
          !(defined?(pbIsImportantItem?) && pbIsImportantItem?(item))
        end

        def removeItem(item)
          $PokemonBag.pbDeleteItem(item)
        end
      end

      if defined?(PokemonMartScene)
        class FreeMartScene < PokemonMartScene
        end
      elsif defined?(PokemonMart_Scene)
        class FreeMartScene < PokemonMart_Scene
        end
      end

      if defined?(PokemonMartScreen)
        class FreeMartScreen < PokemonMartScreen
        end
      end

      def self.collect_items
        list = []
        return list unless defined?(PBItems)
        upper = PBItems.respond_to?(:getCount) ? PBItems.getCount : PBItems.maxValue
        i = 0
        while i <= upper
          name = PBItems.getName(i)
          list.push(i) if name && !name.empty?
          i += 1
        end
        list
      end

      def self.open_item_mart
        return unless defined?(FreeMartScreen) && defined?(FreeMartScene)
        stock = collect_items
        return if stock.empty?
        adapter = FreeMartAdapter.new
        scene = FreeMartScene.new
        screen = FreeMartScreen.new(scene, stock, adapter)
        begin
          screen.pbBuyScreen(false)
        rescue ArgumentError
          screen.pbBuyScreen
        end
        pbScrollMap(-6, -5, -5) if respond_to?(:pbScrollMap, true)
      end

      def self.heal_party
        return unless $Trainer && $Trainer.party
        $Trainer.party.each do |pkmn|
          pkmn.heal if pkmn && pkmn.respond_to?(:heal)
        end
      end

      def self.raise_pokemon_level(pkmn, host_scene)
        return unless pkmn
        max_lvl = defined?(PBExperience::MAXLEVEL) ? PBExperience::MAXLEVEL : 100
        return if pkmn.level >= max_lvl
        target = pkmn.level + 1
        begin
          pbChangeLevel(pkmn, target)
        rescue ArgumentError
          begin
            pbChangeLevel(pkmn, target, host_scene, false)
          rescue ArgumentError
            pbChangeLevel(pkmn, target, host_scene)
          end
        end
      end

      def self.open_level_picker(viewport)
        return unless $Trainer && $Trainer.party && !$Trainer.party.empty?
        labels = $Trainer.party.map { |pkmn| pkmn.name } + ["Cancel"]
        picker = Window_CommandPokemon.new(labels)
        picker.viewport = viewport
        picker.width = 160
        picker.x = 0
        picker.y = 0
        picker.visible = true
        picker.active = true
        begin
          loop do
            Graphics.update
            Input.update
            picker.update
            if Input.trigger?(Input::B)
              break
            elsif Input.trigger?(Input::C)
              idx = picker.index
              if idx >= 0 && idx < $Trainer.party.size
                raise_pokemon_level($Trainer.party[idx], picker)
              else
                break
              end
            end
          end
        ensure
          picker.dispose if picker && !picker.disposed?
        end
      end

      def self.open_menu
        return if @menu_open
        @menu_open = true
        viewport = Viewport.new(0, 0, Graphics.width, Graphics.height)
        viewport.z = 99999
        wtw_label = $wtw ? "Disable WTW" : "Enable WTW"
        cmd_win = Window_CommandPokemon.new(["Get Items", "Heal Party", "Level Up", wtw_label, "Cancel"])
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
                cmd_win.visible = false
                cmd_win.active = false
                open_level_picker(viewport)
                break
              when 3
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

  class Scene_Map
    if method_defined?(:updateMaps) && !method_defined?(:zscripter_cheat_orig_updateMaps)
      alias zscripter_cheat_orig_updateMaps updateMaps
      def updateMaps
        if (Input.triggerex?(Input::F8) or Input.trigger?(Input::F8)) and $CHEATS
          $game_temp.menu_calling = false if $game_temp && $game_temp.respond_to?(:menu_calling=)
          $game_player.straighten if $game_player && $game_player.respond_to?(:straighten)
          $game_map.update if $game_map && $game_map.respond_to?(:update)
          ZScripterCheat::EssentialsLegacy.open_menu
          if $MapFactory
            $MapFactory.maps.each { |m| m.update } if $MapFactory.respond_to?(:maps)
            $MapFactory.updateMaps(self) if $MapFactory.respond_to?(:updateMaps)
          end
          return
        end
        zscripter_cheat_orig_updateMaps
      end
    end
  end

  class Game_Player
    unless method_defined?(:zscripter_cheat_orig_update)
      alias zscripter_cheat_orig_update update
      def update
        if (Input.triggerex?(Input::F8) or Input.trigger?(Input::F8)) and $CHEATS
          $game_temp.in_menu = true if $game_temp && $game_temp.respond_to?(:in_menu=)
          begin
            ZScripterCheat::EssentialsLegacy.open_menu
          ensure
            $game_temp.in_menu = false if $game_temp && $game_temp.respond_to?(:in_menu=)
          end
        end
        zscripter_cheat_orig_update
      end
    end

    if method_defined?(:passable?) && !method_defined?(:zscripter_cheat_orig_passable?)
      alias zscripter_cheat_orig_passable? passable?
      def passable?(x, y, d, *rest)
        if $wtw
          nx, ny = ZScripterCheat::EssentialsLegacy.step_target(x, y, d)
          return $game_map ? $game_map.valid?(nx, ny) : true
        end
        if rest.empty?
          zscripter_cheat_orig_passable?(x, y, d)
        else
          zscripter_cheat_orig_passable?(x, y, d, *rest)
        end
      end
    end
  end
end
