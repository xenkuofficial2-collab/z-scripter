                                                                        
                                                                     
                                                                           
                                                                     
                                                                        
                                
root.BacklogMenu = {
    Type = BacklogMenuType.SG0,
    DrawType = DrawComponentType.SystemMenu,
    BacklogBackgroundSprite = "BacklogBackground",
    EntryHighlightSprite = "EntryHighlight",
    EntryHighlightLocation = EntryHighlightLocationType.BottomLeftOfEntry,
    EntryHighlightOffset = { X = 0, Y = 14 },
    EntryHighlightPadding = 0.0,
    VoiceIconSprite = "VoiceIcon",
    VoiceIconOffset = { X = -14, Y = -2 },
    ScrollbarTrackSprite = "ScrollbarTrack",
    ScrollbarThumbSprite = "ScrollbarThumb",
    ScrollbarPosition = { X = 1784, Y = 10 },
    ScrollbarThumbLength = 91,
    EntriesStart = { X = 0, Y = 90 },
    RenderingBounds = { X = 168, Y = 50, Width = 1604, Height = 980 },
    HoverBounds = { X = 168, Y = 50, Width = 1604, Height = 980 },
    EntryYPadding = 30,
    FadeInDuration = 0.27,
    FadeOutDuration = 0.27,
    ScrollingSpeed = 900,
    PageUpDownHeight = 900
};

root.Sprites["BacklogBackground"] = {
    Sheet = "Backlog",
    Bounds = { X = 0, Y = 0, Width = 1920, Height = 1080 },
};

root.Sprites["VoiceIcon"] = {
    Sheet = "Backlog",
    Bounds = { X = 1929, Y = 117, Width = 58, Height = 44 },
};

                                                                    
root.Sprites["EntryHighlight"] = {
    Sheet = "Data",
    Bounds = { X = 1482, Y = 11, Width = 301, Height = 32 }
};

                                
root.Sprites["ScrollbarThumb"] = {
    Sheet = "Backlog",
    Bounds = { X = 1932, Y = 8, Width = 28, Height = 91 },
};

                                                                     
root.Sprites["ScrollbarTrack"] = {
    Sheet = "Backlog",
    Bounds = { X = 1840, Y = 10, Width = 28, Height = 1060 },
};
