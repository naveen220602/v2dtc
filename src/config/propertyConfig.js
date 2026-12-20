export const PROPERTY_CONFIG = {

    common: [

        {
            label: "Width",
            path: "size.width",
            type: "text"
        },

        {
            label: "Height",
            path: "size.height",
            type: "text"
        },

        {
            label: "Content",
            path: "content",
            type: "text"
        },

        {
            label: "CSS Classes",
            path: "className",
            type: "text"
        }

    ],

layout: [

    {
        label: "Display",
        path: "layout.display",
        type: "select",

        options: [
            "block",
            "flex",
            "grid"
        ]
    },

],

    flex: [

    {
        label: "Direction",
        path: "layout.flexDirection",
        type: "select",

        options: [
            "row",
            "column"
        ]
    },

    {
        label: "Justify",
        path: "layout.justifyContent",
        type: "select",

        options: [
            "flex-start",
            "center",
            "flex-end",
            "space-between",
            "space-around",
            "space-evenly"
        ]
    },

    {
        label: "Align",
        path: "layout.alignItems",
        type: "select",

        options: [
            "flex-start",
            "center",
            "flex-end",
            "stretch"
        ]
    },

    {
        label: "Gap",
        path: "layout.gap",
        type: "text"
    },

    {
        label: "Wrap",
        path: "layout.flexWrap",
        type: "select",

        options: [
            "nowrap",
            "wrap"
        ]
    }

],

    grid: [

    {
        label: "Columns",
        path: "layout.gridColumns",
        type: "number"
    },

    {
        label: "Rows",
        path: "layout.gridRows",
        type: "number"
    },

    {
        label: "Col Gap",
        path: "layout.columnGap",
        type: "text"
    },

    {
        label: "Row Gap",
        path: "layout.rowGap",
        type: "text"
    },

    {
        label: "Justify Items",
        path: "layout.justifyItems",
        type: "select",
        options: [
            "stretch",
            "start",
            "center",
            "end"
        ]
    },

    {
        label: "Align Items",
        path: "layout.alignItems",
        type: "select",
        options: [
            "stretch",
            "start",
            "center",
            "end"
        ]
    },

    {
        label: "Auto Flow",
        path: "layout.gridAutoFlow",
        type: "select",
        options: [
            "row",
            "column",
            "row dense",
            "column dense"
        ]
    }

],

    appearance: [

        {
            label: "Background",
            path: "design.background.color",
            type: "color"
        },

    ],

    typography: [
        {
            label: "Font Size",
            path: "design.text.fontSize",
            type: "text"
        },
        {
            label: "Font Weight",
            path: "design.text.fontWeight",
            type: "select",
            options: ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]
        },
        {
            label: "Text Align",
            path: "design.text.textAlign",
            type: "select",
            options: ["left", "center", "right", "justify"]
        },
        {
            label: "Text Color",
            path: "design.text.color",
            type: "color"
        },
        {
            label: "Text Decoration",
            path: "design.text.textDecoration",
            type: "select",
            options: ["none", "underline", "overline", "line-through"]
        }
    ],

    list: [
        {
            label: "List Style",
            path: "design.list.styleType",
            type: "select",
            options: [
                "none",
                "disc",
                "circle",
                "square",
                "decimal",
                "decimal-leading-zero",
                "lower-roman",
                "upper-roman",
                "lower-alpha",
                "upper-alpha"
            ]
        },
        {
            label: "Position",
            path: "design.list.stylePosition",
            type: "select",
            options: [
                "inside",
                "outside"
            ]
        }
    ],

    formAttributes: [
        { label: "Action URL", path: "attributes.action", type: "text" },
        { label: "Method", path: "attributes.method", type: "select", options: ["GET", "POST", "dialog"] }
    ],

    inputAttributes: [
        { label: "Input Type", path: "attributes.type", type: "select", options: ["text", "email", "password", "number", "submit", "button", "checkbox", "radio", "date", "color", "file", "hidden", "image", "month", "range", "reset", "search", "tel", "time", "url", "week"] },
        { label: "Name", path: "attributes.name", type: "text" },
        { label: "Value", path: "attributes.value", type: "text" },
        { label: "Required", path: "attributes.required", type: "select", options: ["false", "true"] }
    ],

    labelAttributes: [
        { label: "For (ID)", path: "attributes.htmlFor", type: "text" }
    ],

    aAttributes: [
        { label: "URL (href)", path: "attributes.href", type: "text" },
        { label: "Open In", path: "attributes.target", type: "select", options: ["_self", "_blank"] }
    ]

};