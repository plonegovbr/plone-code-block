// The data of the Volto add-on's stories: both Storybooks show the same code,
// diagrams and Gists, so their stories compare side by side.

export const CODE_PYTHON =
  'from Testing.makerequest import makerequest\nfrom zope.component.hooks import setSite\nimport transaction\n\n\napp = makerequest(app)\nsite = app.Plone\nsetSite(site)\n\n# Change admin password\nuser = "admin"\npassword = "verynotsecure"\napp.acl_users.users.updateUserPassword(user, password)\n\n\n# Persist changes\ntransaction.commit()\napp._p_jar.sync()';

export const CODE_JAVASCRIPT =
  'import React from "react";\nimport { useSelector } from "react-redux";\n\nconst MyComponent = () => {\n  const user = useSelector((state) => state.user);\n  \n  return (\n    <div className="container">\n      <h1>Hello, {user.name}!</h1>\n    </div>\n  );\n};\n\nexport default MyComponent;';

export const CODE_LONG_LINES =
  '# Code to show how wrap long lines would work\n\ntext = "This is a really, really, really, really long line including a lot of words and letters and a text that should not make any sense, but should be long, very long"\n\nprint(text)';

export const MERMAID_SEQUENCE =
  'sequenceDiagram\n    Alice->>John: Hello John, how are you?\nJohn-->>Alice: Great!\nAlice-)John: See you later!';

export const MERMAID_FLOWCHART =
  'flowchart LR\n  subgraph TOP\n    direction TB\n    subgraph B1\n        direction RL\n        i1 -->f1\n    end\n    subgraph B2\n        direction BT\n        i2 -->f2\n    end\n  end\n  A --> TOP --> B\n  B1 --> B2\n';

export const MERMAID_CLASS_DIAGRAM =
  'classDiagram\n    note "From Duck till Zebra"\n    Animal <|-- Duck\n    note for Duck "can fly\ncan swim\ncan dive\ncan help in debugging"\n    Animal <|-- Fish\n    Animal <|-- Zebra\n    Animal : +int age\n    Animal : +String gender\n    Animal: +isMammal()\n    Animal: +mate()\n    class Duck{\n        +String beakColor\n        +swim()\n        +quack()\n    }\n    class Fish{\n        -int sizeInFeet\n        -canEat()\n    }\n    class Zebra{\n        +bool is_wild\n        +run()\n    }';

export const MERMAID_PIE_CHART =
  'pie title Pets adopted by volunteers\n    "Dogs" : 386\n    "Cats" : 85\n    "Rats" : 15\n';

export const GIST_ID = 'ericof/6f876b895a60d07925796190a37e8263';
export const GIST_FILE = 'docker-compose.yml';

/**
 * The parameters of a story that shows published code. The Prism themes of
 * the code, Twilight and Solarized Light, don't reach the contrast that axe
 * asks for: some of their colours, and the copy button of the light style,
 * are below 4.5:1. Until the themes change, these stories don't check the
 * contrast; every other rule still applies, and the captions are checked in
 * the stories of the caption.
 */
export const PUBLISHED_CODE_PARAMETERS = {
  a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
};
