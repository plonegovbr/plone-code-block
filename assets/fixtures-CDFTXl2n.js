import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";var t,n,r,i,a,o,s,c,l;function u(){return(u=e((()=>{t=`from Testing.makerequest import makerequest
from zope.component.hooks import setSite
import transaction


app = makerequest(app)
site = app.Plone
setSite(site)

# Change admin password
user = "admin"
password = "verynotsecure"
app.acl_users.users.updateUserPassword(user, password)


# Persist changes
transaction.commit()
app._p_jar.sync()`,n=`import React from "react";
import { useSelector } from "react-redux";

const MyComponent = () => {
  const user = useSelector((state) => state.user);
  
  return (
    <div className="container">
      <h1>Hello, {user.name}!</h1>
    </div>
  );
};

export default MyComponent;`,r=`# Code to show how wrap long lines would work

text = "This is a really, really, really, really long line including a lot of words and letters and a text that should not make any sense, but should be long, very long"

print(text)`,i=`sequenceDiagram
    Alice->>John: Hello John, how are you?
John-->>Alice: Great!
Alice-)John: See you later!`,a=`flowchart LR
  subgraph TOP
    direction TB
    subgraph B1
        direction RL
        i1 -->f1
    end
    subgraph B2
        direction BT
        i2 -->f2
    end
  end
  A --> TOP --> B
  B1 --> B2
`,o=`classDiagram
    note "From Duck till Zebra"
    Animal <|-- Duck
    note for Duck "can fly
can swim
can dive
can help in debugging"
    Animal <|-- Fish
    Animal <|-- Zebra
    Animal : +int age
    Animal : +String gender
    Animal: +isMammal()
    Animal: +mate()
    class Duck{
        +String beakColor
        +swim()
        +quack()
    }
    class Fish{
        -int sizeInFeet
        -canEat()
    }
    class Zebra{
        +bool is_wild
        +run()
    }`,s=`pie title Pets adopted by volunteers
    "Dogs" : 386
    "Cats" : 85
    "Rats" : 15
`,c=`ericof/6f876b895a60d07925796190a37e8263`,l=`docker-compose.yml`})))()}export{c as a,s as c,l as i,i as l,r as n,o,t as r,a as s,n as t,u};