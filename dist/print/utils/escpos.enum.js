export var EscPosCommands;
(function (EscPosCommands) {
    EscPosCommands["INITIALIZE"] = "\u001B@";
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values -- an alias of INITIALIZE
    EscPosCommands["RESET"] = "\u001B@";
    EscPosCommands["ALIGN_LEFT"] = "\u001Ba0";
    EscPosCommands["ALIGN_CENTER"] = "\u001Ba1";
    EscPosCommands["ALIGN_RIGHT"] = "\u001Ba2";
    EscPosCommands["TEXT_SMALL"] = "\u001BM1";
    EscPosCommands["TEXT_NORMAL"] = "\u001BM0";
    EscPosCommands["LINE_BREAK"] = "\n";
    EscPosCommands["BOLD_ON"] = "\u001BE\u0001";
    EscPosCommands["BOLD_OFF"] = "\u001BE\0";
    EscPosCommands["UNDERLINE_ON"] = "\u001B-\u0001";
    EscPosCommands["UNDERLINE_OFF"] = "\u001B-\0";
    EscPosCommands["TEXT_DOUBLE"] = "\u001D!\u0011";
    EscPosCommands["TEXT_DOUBLE_HEIGHT"] = "\u001D!\u0010";
    EscPosCommands["TEXT_NORMAL_SIZE"] = "\u001D!\0";
    EscPosCommands["FEED_LINES"] = "\u001Bd\u0005";
    EscPosCommands["LINE_SPACING"] = "\u001B3\u0010";
    EscPosCommands["CUT_FULL"] = "\u001DV\0";
    EscPosCommands["CUT_PARTIAL"] = "\u001DV\u0001";
})(EscPosCommands || (EscPosCommands = {}));
