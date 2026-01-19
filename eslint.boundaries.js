import boundaries from "eslint-plugin-boundaries"

export default [
    {
        plugins: {
            boundaries
        },
        settings: {
            "import/resolver": {
                typescript: {
                    alwaysTryTypes: true,
                }
            },
            "boundaries/elements": [
                {
                    type: "app",
                    pattern: "./src/app"
                },
                {
                    type: "features",
                    pattern: "./src/features/*"
                },
                {
                    type: "shared",
                    pattern: "./src/shared"
                }
            ]
        },
        rules: {
            "boundaries/element-types": [
                2,
                {
                    default: "allow",
                    rules: [
                        {
                            from: "shared",
                            disallow: ["app", "features"],
                            message: "Module of a underlying layer (${file.type}) can't be imported by a upperlying layer (${dependency.type})"
                        },
                        {
                            from: "features",
                            disallow: ["app"],
                            message: "Module of a underlying layer (${file.type}) can't be imported by a upperlying layer (${dependency.type})"
                        }
                    ]
                }
            ],
            "boundaries/entry-point": [
                2, 
                {
                    default: "disallow",
                    message: "Module (${file.type}) must be imported through public API. Straight import from (${dependency.source}) restricted",
                    rules: [
                        {
                            target: ["shared", "app"],
                            allow: "**",
                        },
                        {
                            target: ["features"],
                            allow: ("index.(ts|tsx)")
                        }
                    ]
                }
            ]
        }
    }
];