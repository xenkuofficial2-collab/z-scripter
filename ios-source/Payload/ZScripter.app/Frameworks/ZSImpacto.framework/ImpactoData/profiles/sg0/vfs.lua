                                                                          
                                                                        
                                         
root.Vfs = {
    Mounts = {
        ["script"] = {root.BasePaths.RootGamedataDir .. "/script.mpk"},
        ["system"] = {root.BasePaths.RootGamedataDir .. "/system.mpk"},
        ["bgm"] = {root.BasePaths.RootGamedataDir .. "/bgm.mpk"},
        ["se"] = {root.BasePaths.RootGamedataDir .. "/se.mpk"},
                                                                           
                                         
        ["sysse"] = {{ Path = root.BasePaths.RootGamedataDir .. "/se.mpk",
            Names = {"SGSE700", "SGSE701", "SGSE702", "SGSE703", "SGSE704", "SGSE705", "SGSE706"} }},
        ["voice"] = {root.BasePaths.RootGamedataDir .. "/voice.mpk"},
        ["bg"] = {root.BasePaths.RootGamedataDir .. "/bg.mpk"},
        ["chara"] = {root.BasePaths.RootGamedataDir .. "/chara.mpk"},
        ["mask"] = {root.BasePaths.RootGamedataDir .. "/mask.mpk"},
                                                                         
        ["manual"] = {root.BasePaths.RootGamedataDir .. "/manual.mpk"},
                                                                            
                                                                           
                                                                           
                                               
        ["movie"] = {
            {
                Path = root.BasePaths.RootGamedataDir .. "/movie/" ..
                    ((root.ZSHost and root.ZSHost.MovieHeight == 1080) and "1920x1080" or "1280x720"),
                Names = {
                    "end01", "end02", "end03", "end04",
                    "imv001", "imv002", "imv003", "imv004", "imv005", "imv006",
                    "imv007", "imv008", "imv009", "imv010", "imv011", "imv012",
                    "op", "tit_000", "tit_001", "tit_a01", "tit_a02", "tit_a03",
                    "tit_a04", "tit_b01", "tit_b02", "tit_b03a", "tit_b03b",
                    "tit_b04", "tit_k01", "tit_m01", "tit_t01", "anisama", "intro",
                },
            },
        },
    }
};
