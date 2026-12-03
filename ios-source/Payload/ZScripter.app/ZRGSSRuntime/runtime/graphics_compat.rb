# -*- coding: utf-8 -*-
                                                                           
                                                                             
                                                                           
                                                                        
                                      
if CFG.to_hash.fetch('automaticCompatibilityScripts', true) != false &&
   Graphics.respond_to?(:snap_to_bitmap) && System.platform !~ /windows/i
  lambda do
    capture = Graphics.method(:snap_to_bitmap)
    previous = Graphics.method(:singleton_method_added)
    installing = false
    adapted = false
    singleton = class << Graphics; self; end
    singleton.send(:define_method, :singleton_method_added) do |name|
      previous.call(name)
      next if name != :snap_to_bitmap || installing || adapted
      protocol = [['GetDC', 'user32', 'getdc'], ['BitBlt', 'gdi32', 'bitblt'],
                  ['GetDIBits', 'gdi32', 'getdibits']]
      gdi_matches = defined?(Win32API) && protocol.all? do |constant, dll, function|
        if const_defined?(constant)
          api = const_get(constant)
          api.is_a?(Win32API) &&
            api.instance_variable_get('@dll').to_s.downcase.sub(/\.dll$/, '') == dll &&
            api.instance_variable_get('@func').to_s.downcase == function
        else
          false
        end
      end
      sprite_resizer_matches = $rgss_version == 1 &&
        respond_to?(:haveresizescreen) &&
        class_variable_defined?(:@@deletefailed)
      next unless gdi_matches || sprite_resizer_matches
      installing = true
      begin
        singleton.send(:define_method, :snap_to_bitmap) { |*arguments| capture.call(*arguments) }
        adapted = true
        System.puts(gdi_matches ?
          'ZRGSS legacy GDI screenshot routed to native framebuffer capture' :
          'ZRGSS Sprite_Resizer screenshot routed to native framebuffer capture')
      ensure
        installing = false
      end
    end
  end.call
end
