# coding: utf-8
# ZScripter built-in cheat menu for RGSS2 (RPG Maker VX).
# Original implementation for ZRGSS.

module ZScripterCheat
  module VX
    MAX_GOLD = 9999999
    MAX_ITEM_COUNT = 99
    MAX_ACTOR_LEVEL = 99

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
      return unless $game_party && $game_party.members
      leader = $game_party.members[0]
      return unless leader
      steps.times do
        break if leader.level >= MAX_ACTOR_LEVEL
        leader.level_up
      end
    end

    def self.grant_gold(amount)
      return unless $game_party
      room = MAX_GOLD - $game_party.gold
      delta = room > amount ? amount : room
      $game_party.gain_gold(delta) if delta > 0
    end

    class QuantityWindow < Window_Base
      attr_reader :quantity

      def initialize(x, y)
        super(x, y, 304, 120)
        @entry = nil
        @limit = 1
        @quantity = 1
      end

      def configure(entry, limit)
        @entry = entry
        @limit = limit > 0 ? limit : 1
        @quantity = 1
        refresh
      end

      def refresh
        self.contents.clear
        return unless @entry
        draw_item_name(@entry, 0, 0)
        self.contents.font.color = normal_color
        self.contents.draw_text(204, 0, 24, WLH, "×")
        self.contents.draw_text(228, 0, 44, WLH, @quantity.to_s, 2)
        draw_currency_value(0, 4, WLH * 2, 264)
      end

      def update
        super
        return unless self.active
        previous = @quantity
        if Input.repeat?(Input::RIGHT) && @quantity < @limit
          @quantity += 1
        elsif Input.repeat?(Input::LEFT) && @quantity > 1
          @quantity -= 1
        elsif Input.repeat?(Input::UP) && @quantity < @limit
          @quantity = [@quantity + 10, @limit].min
        elsif Input.repeat?(Input::DOWN) && @quantity > 1
          @quantity = [@quantity - 10, 1].max
        end
        if @quantity != previous
          Sound.play_cursor
          refresh
        end
      end
    end

    class CatalogWindow < Window_Selectable
      def initialize(x, y)
        super(x, y, 280, 304)
        @column_max = 1
        refresh
        self.index = 0
      end

      def current_entry
        @entries && self.index >= 0 ? @entries[self.index] : nil
      end

      def enabled?(entry)
        entry && $game_party.item_number(entry) < MAX_ITEM_COUNT
      end

      def refresh
        @entries = VX.all_catalog_entries
        @item_max = @entries.size
        create_contents
        @item_max.times { |idx| draw_item(idx) }
      end

      def draw_item(idx)
        entry = @entries[idx]
        return unless entry
        rect = item_rect(idx)
        self.contents.clear_rect(rect)
        allowed = enabled?(entry)
        rect.width -= 4
        draw_item_name(entry, rect.x, rect.y, allowed)
        self.contents.font.color = normal_color
        self.contents.font.color.alpha = allowed ? 255 : 128
        self.contents.draw_text(rect, entry.price.to_s, 2)
      end
    end

    class MenuScene
      def main
        start
        Graphics.transition
        loop do
          Graphics.update
          Input.update
          update
          break if $scene != self
        end
        Graphics.freeze
        terminate
      end

      def start
        @mode = :main
        @main_win = Window_Command.new(160, ["Level Up", "Gain Gold", "Get Items", "Cancel"])
        @level_win = Window_Command.new(160, LEVEL_OPTIONS.map { |p| p[0] } + ["Cancel"])
        @gold_win = Window_Command.new(160, GOLD_OPTIONS.map { |p| p[0] } + ["Cancel"])
        @catalog_win = CatalogWindow.new(0, 0)
        @qty_win = QuantityWindow.new(0, 0)
        activate_panel(:main)
      end

      def terminate
        [@main_win, @level_win, @gold_win, @catalog_win, @qty_win].each do |win|
          win.dispose if win && !win.disposed?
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
          active_now = (key == panel)
          win.visible = active_now
          win.active = active_now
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
          Sound.play_cancel
          $scene = Scene_Map.new
        elsif Input.trigger?(Input::C)
          case @main_win.index
          when 0
            Sound.play_decision
            @level_win.index = 0
            activate_panel(:level)
          when 1
            Sound.play_decision
            @gold_win.index = 0
            activate_panel(:gold)
          when 2
            Sound.play_decision
            @catalog_win.refresh
            activate_panel(:catalog)
          else
            Sound.play_cancel
            $scene = Scene_Map.new
          end
        end
      end

      def handle_level_input
        if Input.trigger?(Input::B)
          Sound.play_cancel
          activate_panel(:main)
        elsif Input.trigger?(Input::C)
          idx = @level_win.index
          if idx >= 0 && idx < LEVEL_OPTIONS.size
            Sound.play_decision
            VX.grant_levels(LEVEL_OPTIONS[idx][1])
            $scene = Scene_Map.new
          else
            Sound.play_cancel
            activate_panel(:main)
          end
        end
      end

      def handle_gold_input
        if Input.trigger?(Input::B)
          Sound.play_cancel
          activate_panel(:main)
        elsif Input.trigger?(Input::C)
          idx = @gold_win.index
          if idx >= 0 && idx < GOLD_OPTIONS.size
            Sound.play_decision
            VX.grant_gold(GOLD_OPTIONS[idx][1])
            $scene = Scene_Map.new
          else
            Sound.play_cancel
            activate_panel(:main)
          end
        end
      end

      def handle_catalog_input
        if Input.trigger?(Input::B)
          Sound.play_cancel
          $scene = Scene_Map.new
        elsif Input.trigger?(Input::C)
          entry = @catalog_win.current_entry
          if entry.nil? || !@catalog_win.enabled?(entry)
            Sound.play_buzzer
            return
          end
          remaining = MAX_ITEM_COUNT - $game_party.item_number(entry)
          if remaining <= 0
            Sound.play_buzzer
            return
          end
          Sound.play_decision
          @selected_entry = entry
          @qty_win.configure(entry, remaining)
          activate_panel(:qty)
        end
      end

      def handle_qty_input
        if Input.trigger?(Input::B)
          Sound.play_cancel
          activate_panel(:catalog)
        elsif Input.trigger?(Input::C)
          Sound.play_shop
          $game_party.gain_item(@selected_entry, @qty_win.quantity)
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
      if (Input.triggerex?(Input::F8) or Input.trigger?(Input::F8)) and $CHEATS
        ZScripterCheat::VX.launch
        return
      end
      zscripter_cheat_orig_update
    end
  end
end

class Game_Player
  unless method_defined?(:zscripter_cheat_orig_update)
    alias zscripter_cheat_orig_update update
    def update
      if (Input.triggerex?(Input::F8) or Input.trigger?(Input::F8)) and $CHEATS
        ZScripterCheat::VX.launch
        return
      end
      zscripter_cheat_orig_update
    end
  end
end
