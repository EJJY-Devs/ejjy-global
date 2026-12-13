export declare enum EscPosCommands {
    INITIALIZE = "\u001B@",// Initialize printer (also resets most settings)
    RESET = "\u001B@",// Same as initialize - reset printer to default state
    ALIGN_LEFT = "\u001Ba0",// Left align
    ALIGN_CENTER = "\u001Ba1",// Center align
    ALIGN_RIGHT = "\u001Ba2",// Right align
    TEXT_SMALL = "\u001BM1",// Small text
    TEXT_NORMAL = "\u001BM0",// Normal text
    LINE_BREAK = "\n",// Line break
    BOLD_ON = "\u001BE\u0001",// Bold ON
    BOLD_OFF = "\u001BE\0",// Bold OFF
    UNDERLINE_ON = "\u001B-\u0001",// Single underline
    UNDERLINE_OFF = "\u001B-\0",// Underline OFF
    TEXT_DOUBLE = "\u001D!\u0011",// Double width and height text
    TEXT_DOUBLE_HEIGHT = "\u001D!\u0010",// Double height only (normal width)
    TEXT_NORMAL_SIZE = "\u001D!\0",// Normal size text
    FEED_LINES = "\u001Bd\u0005",// Feed paper 5 lines
    LINE_SPACING = "\u001B3\u0010",// Set line spacing to 16 dots
    CUT_FULL = "\u001DV\0",// Full cut (only for printers with a cutter)
    CUT_PARTIAL = "\u001DV\u0001"
}
