                                                                       
                                                                             
                                                                
                                                

root.SysMesBoxDisplay = {
    Type = SysMesBoxType.SG,
    DrawType = DrawComponentType.SystemMessage,

    TextFontSize = 42,
    TextX = 960,                                                      
    TextMiddleY = 540,                                  
    TextLineHeight = 56,
    TextMarginY = 0,
    AnimationSpeed = 55,
    FadeInDuration = 0.2,
    FadeOutDuration = 0.2,

    BoxColor = { X = 0.0, Y = 0.0, Z = 0.0, W = 0.78 },
    BoxEdgeColor = { X = 1.0, Y = 1.0, Z = 1.0, W = 0.35 },
    BoxEdgeHeight = 2,
    BoxPaddingY = 40,
    ChoiceGap = 28,
    ChoiceHeight = 60,
    ChoicePaddingX = 48,
    ChoiceMinWidth = 260,
    ChoiceSpacing = 80,
    ChoiceHighlightColor = { X = 1.0, Y = 1.0, Z = 1.0, W = 0.28 },
    ChoiceFrameColor = { X = 1.0, Y = 1.0, Z = 1.0, W = 0.08 },

    CursorSprite = "SysMesBoxCursor",
    CursorOffset = { X = 14, Y = 17 },
};

                                                   
root.Sprites["SysMesBoxCursor"] = {
    Sheet = "Title",
    Bounds = { X = 1930, Y = 206, Width = 25, Height = 25 },
};
