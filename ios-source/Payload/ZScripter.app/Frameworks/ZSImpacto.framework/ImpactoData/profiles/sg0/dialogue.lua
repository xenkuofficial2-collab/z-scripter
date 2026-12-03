                                                        
root.Sprites["ADVBox"] = {
    Sheet = "MesWin",
    Bounds = { X = 0, Y = 886, Width = 1920, Height = 323 },
};


root.Dialogue = {
    TipsMessageModeIdx = 7,

    REVMessageModeIdx = 9,
    REVColor = 0,
    REVNameColor = 24,
    REVOutlineMode = 2,
    REVNameOutlineMode = 2,
    ADVBoxSprite = "ADVBox",
    ADVBoxPos = { X = 0, Y = 757 },
    FadeOutDuration = 0.33,
    FadeInDuration = 0.33,
    TextFadeInDuration = 0.33,
    TextFadeOutDuration = 0.33,
    DialogueBoxCurrentType = DialogueBoxType.SG0,
    NVLBoxMaxOpacity = 0.55,

                                                                     
                                                                         
                                                
    AutoButtonSprite = "MesAutoButton",
    AutoButtonOnSprite = "MesAutoButtonOn",
    AutoButtonPos = { X = 1636, Y = 739 },
    SkipButtonSprite = "MesSkipButton",
    SkipButtonOnSprite = "MesSkipButtonOn",
    SkipButtonPos = { X = 1770, Y = 739 },
    AutoIndicatorSprite = "MesAutoIndicator",
    SkipIndicatorSprite = "MesSkipIndicator",
    IndicatorPos = { X = 1750, Y = 16 },
    IndicatorBlinkDuration = 1.2,

                                                                   
                                                                            
    NametagCurrentType = NametagType.SG0,
    NametagPosition = { X = 6, Y = 2 },
    NametagLeftSprite = "NametagLeftSprite",
    NametagRightSprite = "NametagRightSprite",

                                                               
    WaitIconCurrentType = WaitIconType.SpriteAnimation,
    WaitIconSpriteAnimation = "WaitIconSpriteAnimationDef",
    KeyWaitIconPos = { X = 0, Y = 0 },
                                                            
    WaitIconOffset = { X = 4, Y = -51 },

    DialogueFont = "Default",
    SetFontSizeRatio = 1000.0,
    DefaultFontSize = 48,
    ColorTable = {
        {0xFFFFFF, 0x000000}, {0x5080FF, 0x000000},
        {0xFF7080, 0x000000}, {0xFFA0F8, 0x000000},
        {0x46FF80, 0x000000}, {0x90FFFF, 0x000000},
        {0xFFFF70, 0x000000}, {0x80FFC0, 0x000000},
        {0xFFB080, 0x000000}, {0xB080FF, 0x000000},
        {0x000000, 0x808080}, {0x000000, 0x5080FF},
        {0x000000, 0xFF7080}, {0x000000, 0xFFA0F8},
        {0x000000, 0x268840}, {0x000000, 0x409999},
        {0x000000, 0x888830}, {0x000000, 0x80FFC0},
        {0x000000, 0xFFB080}, {0x000000, 0xB080FF},
        {0xD0D0D0, 0x000000}, {0xD0D0FF, 0x000000},
        {0xFFD0D0, 0x000000}, {0xFFD0FF, 0x000000},
        {0xD0FFD0, 0x000000}, {0xD0FFFF, 0x000000},
        {0xFFFFD0, 0x000000}, {0xE8FFD0, 0x000000},
        {0xFFE8D0, 0x000000}, {0xD0E8FF, 0x000000},
        {0xFFFFFF, 0x808080}, {0xFFFFFF, 0x5080FF},
        {0xFFFFFF, 0xFF7080}, {0xFFFFFF, 0xFFA0F8},
        {0xFFFFFF, 0x46FF80}, {0xFFFFFF, 0x90FFFF},
        {0xFFFFFF, 0xFFFF70}, {0xFFFFFF, 0x80FFC0},
        {0xFFFFFF, 0xFFB080}, {0xFFFFFF, 0xB080FF},
        {0xFFEEEE, 0x000000}, {0xFFCCCC, 0x000000},
        {0xFFAAAA, 0x000000}, {0xFF9999, 0x000000},
        {0xFF8888, 0x000000}, {0xFFFF00, 0x000000},
        {0xFEF000, 0x000000}, {0xFF7777, 0x000000},
        {0xFF6666, 0x000000}, {0xFF5555, 0x000000},
        {0xFF4444, 0x000000}, {0xFF3333, 0x000000},
        {0xFF2222, 0x000000}, {0xFF0000, 0x000000},
        {0xDD0000, 0x000000}, {0xBB0000, 0x000000},
        {0xB00000, 0x000000}, {0xAA0000, 0x000000},
        {0x950000, 0x000000}, {0x808080, 0x000000},
        {0xAAAAAA, 0x000000}, {0xAAC1C9, 0x000000},
        {0x000000, 0x000000}, {0x000000, 0x000000},
        {0x000000, 0x000000}, {0x000000, 0x000000},
        {0x000000, 0x000000}, {0xF80B0B, 0x000000},
        {0xF8910B, 0x000000}, {0x33F12A, 0x000000}
    },
    MaxPageSize = 2000,
    PageCount = 3,
                                                                           
                                                                         
                                                                            
                                                               
    ColorTagIsUint8 = false
};

                                                                        
        
                                                                         
                                                                       
          
root.Sprites["MesAutoButtonOn"] = {
    Sheet = "MesWin", Bounds = { X = 2207, Y = 1024, Width = 119, Height = 38 } };
root.Sprites["MesAutoButton"] = {
    Sheet = "MesWin", Bounds = { X = 2207, Y = 1078, Width = 119, Height = 38 } };
root.Sprites["MesSkipButtonOn"] = {
    Sheet = "MesWin", Bounds = { X = 2207, Y = 1132, Width = 119, Height = 38 } };
root.Sprites["MesSkipButton"] = {
    Sheet = "MesWin", Bounds = { X = 2207, Y = 1186, Width = 119, Height = 38 } };
root.Sprites["MesAutoIndicator"] = {
    Sheet = "MesWin", Bounds = { X = 2477, Y = 450, Width = 150, Height = 150 } };
root.Sprites["MesSkipIndicator"] = {
    Sheet = "MesWin", Bounds = { X = 2477, Y = 1200, Width = 150, Height = 150 } };

root.Sprites["NametagLeftSprite"] = {
    Sheet = "MesWin",
    Bounds = { X = 5, Y = 820, Width = 158, Height = 28 }
};

root.Sprites["NametagRightSprite"] = {
    Sheet = "MesWin",
    Bounds = { X = 173, Y = 820, Width = 158, Height = 28 }
};

MakeAnimation({
    Name = "WaitIconSpriteAnimationDef",
    Sheet = "MesWin",
    FirstFrameX = 1924,
    FirstFrameY = 909,
    FrameWidth = 54,
    ColWidth = 54,
    FrameHeight = 54,
    RowHeight = 54,
    Frames = 20,
    Duration = 0.8,
    Rows = 2,
    Columns = 10,
    PrimaryDirection = AnimationDirections.Right,
    SecondaryDirection = AnimationDirections.Down
});
