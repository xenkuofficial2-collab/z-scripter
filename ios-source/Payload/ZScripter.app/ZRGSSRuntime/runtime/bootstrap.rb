                                                                                
require "json"
require "zlib"
require File.join(JSON.parse(ZRGSSHost.configuration)["_runtime"], "system.rb")

                                                                          
require File.join(ZRGSSHost.options["_runtime"], "font.rb")
require File.join(ZRGSSHost.options["_runtime"], "essentials_compat.rb")
require File.join(ZRGSSHost.options["_runtime"], "graphics_compat.rb")
                                                                             
                                                                             
model = File.join(ZRGSSHost.options["_runtime"], "module_rpg#{$rgss_version}.rb")
model_source = File.binread(model).force_encoding("UTF-8")
                                                                                 
options = CFG.to_hash
custom_script = options["customScript"]
if $rgss_version == 3 && (options["legacyRMEDataLayout"] == true ||
   options.fetch("automaticCompatibilityScripts", true) != false) &&
   !(custom_script.is_a?(String) && !custom_script.empty?)
                                                                           
                                                                           
  [["@battleback_floor_name =", "@battleback1_name ="],
   ["@battleback_wall_name =", "@battleback2_name ="]].each do |old, replacement|
    unless model_source.scan(old).length == 1
      raise "legacyRMEDataLayout requires the pinned RPG3 Map constructor"
    end
    model_source = model_source.sub(old, replacement)
  end
  warn "ZRGSS legacy RME data layout compatibility enabled" if options["legacyRMEDataLayout"] == true
end
eval(model_source, TOPLEVEL_BINDING, model)
                                                                                                 
require File.join(ZRGSSHost.options["_runtime"], "live_translation.rb")
require File.join(ZRGSSHost.options["_runtime"], "translated_text.rb")
