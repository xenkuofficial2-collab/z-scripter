                                                                              
                                                                       
                                                                        
                                                                            
                                 
root.SpriteSheets["Phone"] = {
    Path = { Mount = "system", Id = 16 }, DesignWidth = 3072, DesignHeight = 1536
};

root.GameSpecific = {
    Type = GameSpecificType.SG,
};

local function sprite(name, x, y, w, h)
    root.Sprites[name] = {
        Sheet = "Phone", Bounds = { X = x, Y = y, Width = w, Height = h }
    };
    return name;
end

root.SGPhone = {
    BodySprite = sprite("SGPhoneBody", 6, 25, 553, 1056),
    BodyPos = { X = 1327, Y = 24 },
    HiddenY = 1090,
    ScreenOffset = { X = 72, Y = 142 },
    ScreenSize = { X = 415, Y = 524 },
    ShakeAmplitude = 5,

    StatusBarSprite = sprite("SGPhoneStatusBar", 2656, 0, 415, 47),
    WallpaperSprite = sprite("SGPhoneWallpaper", 2239, 465, 415, 476),
    MenuBackgroundSprite = sprite("SGPhoneMenuBackground", 2656, 284, 415, 477),
    MailBannerSprite = sprite("SGPhoneMailBanner", 2656, 763, 415, 72),
    SettingBannerSprite = sprite("SGPhoneSettingBanner", 2656, 1060, 415, 76),
    PaperSprite = sprite("SGPhonePaper", 2239, 0, 415, 243),
    RowSprite = sprite("SGPhoneRow", 2656, 97, 415, 45),
    DarkRowSprite = sprite("SGPhoneDarkRow", 2656, 236, 415, 47),
    MenuIconSprites = {
        sprite("SGPhoneMenuIcon0", 2663, 1324, 93, 88),
        sprite("SGPhoneMenuIcon1", 2765, 1324, 93, 88),
        sprite("SGPhoneMenuIcon2", 2867, 1324, 93, 88),
        sprite("SGPhoneMenuIcon3", 2969, 1324, 93, 88),
    },
    MenuIconHighlightedSprites = {
        sprite("SGPhoneMenuIconHighlighted0", 2663, 1426, 93, 88),
        sprite("SGPhoneMenuIconHighlighted1", 2765, 1426, 93, 88),
        sprite("SGPhoneMenuIconHighlighted2", 2867, 1426, 93, 88),
        sprite("SGPhoneMenuIconHighlighted3", 2969, 1426, 93, 88),
    },
    MailUnreadSprite = sprite("SGPhoneMailUnread", 619, 586, 31, 22),
    MailReadSprite = sprite("SGPhoneMailRead", 658, 580, 31, 28),
    MailRepliedSprite = sprite("SGPhoneMailReplied", 697, 580, 31, 34),
    AttachmentSprite = sprite("SGPhoneAttachment", 743, 580, 17, 33),
    ClockIconSprite = sprite("SGPhoneClockIcon", 2238, 1010, 38, 41),
    FromIconSprite = sprite("SGPhoneFromIcon", 2277, 1010, 38, 41),
    ToIconSprite = sprite("SGPhoneToIcon", 2317, 1010, 38, 41),
    SubjectIconSprite = sprite("SGPhoneSubjectIcon", 2356, 1010, 38, 41),
    NewMailSprite = sprite("SGPhoneNewMail", 2257, 1339, 72, 64),
    RingSprites = {
        sprite("SGPhoneRing0", 2245, 1450, 68, 83),
        sprite("SGPhoneRing1", 2329, 1450, 68, 83),
    },
    ButtonSprite = sprite("SGPhoneButton", 580, 1120, 361, 91),
    ButtonHighlightedSprite = sprite("SGPhoneButtonHighlighted", 949, 1124, 388, 119),
    AnswerIconSprite = sprite("SGPhoneAnswerIcon", 1105, 752, 84, 36),
    EndIconSprite = sprite("SGPhoneEndIcon", 1382, 752, 83, 44),
    DigitSprites = {},
    SlashSprite = sprite("SGPhoneSlash", 2591, 975, 22, 34),
    StandbyDigitSprites = {},
    WeekdaySprites = {
        sprite("SGPhoneSun", 506, 1238, 52, 26),
        sprite("SGPhoneMon", 582, 1238, 52, 26),
        sprite("SGPhoneTue", 658, 1238, 52, 26),
        sprite("SGPhoneWed", 426, 1263, 56, 26),
        sprite("SGPhoneThu", 506, 1263, 52, 26),
        sprite("SGPhoneFri", 582, 1263, 52, 26),
        sprite("SGPhoneSat", 658, 1263, 52, 26),
    },
    WeekdayFrameSprite = sprite("SGPhoneWeekdayFrame", 418, 1238, 76, 26),
    ColonSprite = sprite("SGPhoneColon", 2622, 975, 16, 34),

                                                                            
    OpenButtonSprite = sprite("SGPhoneOpenButton", 6, 25, 553, 1056),
    OpenButtonPos = { X = 1840, Y = 590 },
    OpenButtonSize = { X = 66, Y = 126 },

    FontSize = 24,
    SmallFontSize = 22,
    LineHeight = 28,
    RowHeight = 33,
    TextColorIndex = 0,
    DarkTextColorIndex = 10,
    LinkColorIndex = 1,
    SelectedLinkColorIndex = 2,
    HighlightColor = { X = 0.3, Y = 0.6, Z = 1.0, W = 0.45 },
    PanelColor = { X = 1.0, Y = 1.0, Z = 1.0, W = 0.94 },
    UnderlineColor = { X = 0.31, Y = 0.5, Z = 1.0, W = 1.0 },
};

local digitX = { 2240, 2267, 2294, 2321, 2349, 2376, 2402, 2429, 2456, 2483 };
for i = 0, 9 do
    root.SGPhone.DigitSprites[i + 1] =
        sprite("SGPhoneDigit" .. i, digitX[i + 1] - 1, 975, 26, 34);
end
                                                        
for i = 0, 9 do
    root.SGPhone.StandbyDigitSprites[i + 1] =
        sprite("SGPhoneStandbyDigit" .. i, 503 + 36 * i, 1365, 32, 48);
end
root.SGPhone.StandbyDigitSprites[11] =
    sprite("SGPhoneStandbySlash", 971, 1365, 32, 48);
