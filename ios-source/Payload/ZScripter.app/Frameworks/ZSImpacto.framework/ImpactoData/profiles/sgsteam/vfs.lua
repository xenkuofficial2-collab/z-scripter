                                                      
root.Vfs = {
    Mounts = {
        ["script"] = {root.BasePaths.RootGamedataDir .. "/script.mpk"},
        ["system"] = {root.BasePaths.RootGamedataDir .. "/system.mpk"},
        ["bgm"] = {root.BasePaths.RootGamedataDir .. "/bgm.mpk"},
        ["se"] = {root.BasePaths.RootGamedataDir .. "/se.mpk"},
                                                                       
                                       
        ["sysse"] = {{ Path = root.BasePaths.RootGamedataDir .. "/se.mpk",
            Names = {"SE700", "SE701", "SE702", "SE703", "SE704", "SE705", "SE706"} }},
        ["voice"] = {root.BasePaths.RootGamedataDir .. "/voice.mpk"},
        ["bg"] = {root.BasePaths.RootGamedataDir .. "/bg.mpk"},
        ["chara"] = {root.BasePaths.RootGamedataDir .. "/chara.mpk"},
        ["mask"] = {root.BasePaths.RootGamedataDir .. "/mask.mpk"},
                                                                             
                                                                         
                                               
        ["movie"] = {
            {
                Path = root.BasePaths.RootGamedataDir .. "/movie/" ..
                    ((root.ZSHost and root.ZSHost.MovieHeight == 1080) and "1920x1080" or "1280x720"),
                Names = {
                    "ar", "ending_c", "ending_f", "ending_m", "ending_r", "ending_s",
                    "imv001", "imv002", "imv003", "imv004", "imv005", "imv006",
                    "imv007", "imv008", "imv009", "imv010", "imv018", "imv023",
                    "imv027", "imv034", "imv034b", "imv036", "imv037", "imv038",
                    "imv039", "imv041", "imv042", "imv043", "imv047", "imv049",
                    "imv050", "imv051", "op", "op2", "prologue01", "prologue02",
                    "timeleapbg", "title",
                },
            },
        },
    }
};

local manualPath = root.BasePaths.RootGamedataDir .. "/manual.mpk";
local manual = io.open(manualPath, "rb");
if manual then
    manual:close();
    root.Vfs.Mounts.manual = { manualPath };
end
