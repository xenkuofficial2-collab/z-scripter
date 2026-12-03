                                                                  
                                                                          
                                                     
                                                                          
         
root.BacklogMenu = {
    Type = BacklogMenuType.SG,
    DrawType = DrawComponentType.SystemMenu,
    BacklogBackgroundSprite = "BacklogBackground",
    EntryHighlightSprite = "EntryHighlight",
    EntryHighlightLocation = EntryHighlightLocationType.BottomLeftOfEntry,
    EntryHighlightOffset = { X = 0, Y = 10 },
    EntryHighlightPadding = 0.0,
    VoiceIconSprite = "VoiceIcon",
    VoiceIconOffset = { X = -14, Y = -4 },
    ScrollbarTrackSprite = "ScrollbarTrack",
    ScrollbarThumbSprite = "ScrollbarThumb",
    ScrollbarPosition = { X = 1800, Y = 12 },
    ScrollbarThumbLength = 103,
                                                            
    EntriesStart = { X = 0, Y = 140 },
    RenderingBounds = { X = 97, Y = 125, Width = 1690, Height = 860 },
    HoverBounds = { X = 150, Y = 125, Width = 1630, Height = 860 },
    EntryYPadding = 30,
    FadeInDuration = 0.27,
    FadeOutDuration = 0.27,
    ScrollingSpeed = 900,
    PageUpDownHeight = 800
};

root.Sprites["BacklogBackground"] = {
    Sheet = "Backlog",
    Bounds = { X = 0, Y = 0, Width = 1920, Height = 1080 },
};

root.Sprites["VoiceIcon"] = {
    Sheet = "Backlog",
    Bounds = { X = 1974, Y = 5, Width = 59, Height = 55 },
};

                                                                   
root.Sprites["EntryHighlight"] = {
    Sheet = "Data",
    Bounds = { X = 67, Y = 43, Width = 91, Height = 20 }
};

root.Sprites["ScrollbarThumb"] = {
    Sheet = "Backlog",
    Bounds = { X = 1940, Y = 58, Width = 12, Height = 103 },
};

                                                                     
root.Sprites["ScrollbarTrack"] = {
    Sheet = "Backlog",
    Bounds = { X = 1840, Y = 12, Width = 12, Height = 1056 },
};
