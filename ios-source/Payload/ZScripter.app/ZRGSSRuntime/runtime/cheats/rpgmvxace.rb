# ZScripter built-in cheat menu for RGSS3 (RPG Maker VX Ace).
# Original implementation for ZRGSS.

module ZScripterCheat
  module VXAce
    LEVEL_CHOICES = [["1 Level", 1], ["5 Level", 5], ["10 Level", 10], ["100 Level", 100]]
    GOLD_CHOICES = [
      ["100 G",  100],
      ["1K G",   1000],
      ["10K G",  10000],
      ["100K G", 100000],
      ["1M G",   1000000]
    ]

    def self.launch
      Sound.play_ok
      SceneManager.call(MenuScene)
    end

    def self.active_actor
      return $game_player.actor if $game_player && $game_player.respond_to?(:actor) && $game_player.actor
      return $game_party.leader if $game_party && $game_party.respond_to?(:leader)
      nil
    end

    def self.collect_catalog(kind)
      table = case kind
              when :items   then $data_items
              when :weapons then $data_weapons
              when :armors  then $data_armors
              else []
              end
      return [] unless table
      entries = []
      table.each do |entry|
        next if entry.nil? || entry.name.nil? || entry.name.empty?
        entries.push(entry)
      end
      entries
    end

    def self.grant_levels(steps)
      actor = active_actor
      return nil unless actor
      steps.times do
        break if actor.respond_to?(:max_level?) && actor.max_level?
        actor.level_up
      end
      actor.level
    end

    def self.grant_gold(amount)
      return 0 unless $game_party
      cap = $game_party.respond_to?(:max_gold) ? $game_party.max_gold : 9999999
      room = cap - $game_party.gold
      delta = room > amount ? amount : room
      $game_party.gain_gold(delta) if delta > 0
      $game_party.gold
    end

    def self.safe_dispose(win)
      win.dispose if win && !win.disposed?
    end
  end
end

class Scene_Map
  unless method_defined?(:zscripter_cheat_orig_update)
    alias zscripter_cheat_orig_update update
    def update
      zscripter_cheat_orig_update
      if (Input.triggerex?(Input::F8) or Input.trigger?(Input::F8)) and $CHEATS
        ZScripterCheat::VXAce.launch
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
        ZScripterCheat::VXAce.launch
      end
    end
  end
end

module ZScripterCheat
  module VXAce
    class MainCommandWindow < Window_Command
      def initialize
        super(0, 0)
      end

      def window_width
        160
      end

      def make_command_list
        add_command("Level Up",    :level_menu)
        add_command("Gain Gold",   :gold_menu)
        add_command("Get Items",   :catalog_items)
        add_command("Get Weapons", :catalog_weapons)
        add_command("Get Armors",  :catalog_armors)
        add_command("Cancel",      :cancel)
      end
    end

    class LevelCommandWindow < Window_Command
      def initialize
        super(0, 0)
      end

      def window_width
        160
      end

      def make_command_list
        LEVEL_CHOICES.each_with_index do |pair, idx|
          add_command(pair[0], :apply_level, true, idx)
        end
        add_command("Cancel", :cancel)
      end
    end

    class GoldCommandWindow < Window_Command
      def initialize
        super(0, 0)
      end

      def window_width
        160
      end

      def make_command_list
        GOLD_CHOICES.each_with_index do |pair, idx|
          add_command(pair[0], :apply_gold, true, idx)
        end
        add_command("Cancel", :cancel)
      end
    end

    class CatalogWindow < Window_Selectable
      def initialize(x, y, height, kind)
        @kind = kind
        @entries = []
        super(x, y, window_width, height)
        refresh
        select(0)
      end

      def window_width
        304
      end

      def item_max
        @entries ? @entries.size : 1
      end

      def current_item
        @entries && index >= 0 ? @entries[index] : nil
      end

      def current_item_enabled?
        enable?(current_item)
      end

      def enable?(entry)
        entry && !$game_party.item_max?(entry)
      end

      def refresh
        @entries = VXAce.collect_catalog(@kind)
        create_contents
        draw_all_items
      end

      def draw_item(idx)
        entry = @entries[idx]
        return unless entry
        rect = item_rect(idx)
        rect.width -= 4
        draw_item_name(entry, rect.x, rect.y, enable?(entry))
        draw_text(rect, "0", 2)
      end
    end

    class MenuScene < Scene_MenuBase
      def start
        super
        build_main_window
      end

      def build_main_window
        @main_win = MainCommandWindow.new
        @main_win.set_handler(:level_menu,      method(:open_level_menu))
        @main_win.set_handler(:gold_menu,       method(:open_gold_menu))
        @main_win.set_handler(:catalog_items,   method(:open_items))
        @main_win.set_handler(:catalog_weapons, method(:open_weapons))
        @main_win.set_handler(:catalog_armors,  method(:open_armors))
        @main_win.set_handler(:cancel,          method(:return_scene))
      end

      def open_level_menu
        @main_win.hide
        @level_win = LevelCommandWindow.new
        @level_win.set_handler(:apply_level, method(:confirm_level))
        @level_win.set_handler(:cancel,      method(:close_level_menu))
      end

      def confirm_level
        idx = @level_win.current_ext
        steps = LEVEL_CHOICES[idx][1]
        new_level = VXAce.grant_levels(steps)
        @level_win.close
        return_scene
        $game_message.add("Player is Level #{new_level} now.") if new_level && $game_message
      end

      def close_level_menu
        @level_win.close
        @level_win.hide
        VXAce.safe_dispose(@level_win)
        @level_win = nil
        @main_win.show
        @main_win.activate
      end

      def open_gold_menu
        @main_win.hide
        @gold_win = GoldCommandWindow.new
        @gold_win.set_handler(:apply_gold, method(:confirm_gold))
        @gold_win.set_handler(:cancel,     method(:close_gold_menu))
      end

      def confirm_gold
        idx = @gold_win.current_ext
        amount = GOLD_CHOICES[idx][1]
        total = VXAce.grant_gold(amount)
        @gold_win.close
        return_scene
        $game_message.add("Player has #{total}G now.") if $game_message
      end

      def close_gold_menu
        @gold_win.close
        @gold_win.hide
        VXAce.safe_dispose(@gold_win)
        @gold_win = nil
        @main_win.show
        @main_win.activate
      end

      def open_items
        open_catalog(:items)
      end

      def open_weapons
        open_catalog(:weapons)
      end

      def open_armors
        open_catalog(:armors)
      end

      def open_catalog(kind)
        @main_win.hide
        @catalog_win = CatalogWindow.new(0, 0, 320, kind)
        @catalog_win.set_handler(:ok,     method(:choose_catalog_entry))
        @catalog_win.set_handler(:cancel, method(:close_catalog))
        @qty_win = Window_ShopNumber.new(0, 0, 120)
        @qty_win.hide
        @qty_win.set_handler(:ok,     method(:confirm_quantity))
        @qty_win.set_handler(:cancel, method(:cancel_quantity))
        @catalog_win.activate
      end

      def choose_catalog_entry
        @selected_entry = @catalog_win.current_item
        unless @selected_entry
          @catalog_win.activate
          return
        end
        @catalog_win.hide
        cap = $game_party.max_item_number(@selected_entry) - $game_party.item_number(@selected_entry)
        cap = 1 if cap < 1
        @qty_win.set(@selected_entry, cap, 0, Vocab::currency_unit)
        @qty_win.show.activate
      end

      def confirm_quantity
        Sound.play_shop
        $game_party.gain_item(@selected_entry, @qty_win.number)
        @qty_win.hide
        @catalog_win.refresh
        @catalog_win.show.activate
      end

      def cancel_quantity
        @qty_win.hide
        @catalog_win.show.activate
      end

      def close_catalog
        @catalog_win.close
        @catalog_win.hide
        VXAce.safe_dispose(@catalog_win)
        @catalog_win = nil
        if @qty_win
          @qty_win.close
          VXAce.safe_dispose(@qty_win)
          @qty_win = nil
        end
        @main_win.show
        @main_win.activate
      end
    end
  end
end
