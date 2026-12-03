# -*- coding: utf-8 -*-
                                                                    
                                                                       
                                                                    
                                                                        
                                                                         
                                                
require "zlib"
runtime = ZRGSSHost.parse_json(ZRGSSHost.configuration)["_runtime"]
                                                                            
                                                                        
runtime_script = lambda do |name|
  legacy = File.join(runtime, "legacy", name)
  File.file?(legacy) ? legacy : File.join(runtime, name)
end
require runtime_script.call("system.rb")

                                                                          
require runtime_script.call("font.rb")
require runtime_script.call("essentials_compat.rb")
require runtime_script.call("graphics_compat.rb")
                                                                            
                                                                    
model = runtime_script.call("module_rpg#{$rgss_version}.rb")
model_source = File.open(model, "rb") { |file| file.read }
                                                                         
                    
model_source.force_encoding("UTF-8") if model_source.respond_to?(:force_encoding)
                                                                                 
options = CFG.to_hash
custom_script = options["customScript"]
                                                                      
                                                                        
                                                                        
                                                                    
                                                                                               
                                      
if $rgss_version == 3 && !(custom_script.is_a?(String) && !custom_script.empty?)
                                                                           
                                                                           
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
                                                                                                 
require runtime_script.call("live_translation.rb")
require runtime_script.call("translated_text.rb")
