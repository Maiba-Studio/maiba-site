export const rooms = [
  {id:"chapel", label:"Chapel", title:"The Chapel", line:"May liwanag pa.", text:"Light a candle for something you still want to make. You don’t have to name it here.", tag:"light"},
  {id:"mirror", label:"Mirror", title:"The Mirror", line:"Who are you when nobody is looking?", text:"Keep the answer to yourself. Turn the glass when you’re ready.", tag:"vision"},
  {id:"cocoon", label:"Cocoon", title:"The Cocoon", line:"Hindi pa tapos.", text:"Some things need a little longer in the dark. This is where the studio keeps its unfinished studies.", tag:"unfinished"},
  {id:"ash", label:"Ash", title:"Archive of Ash", line:"Here lie the things I had to stop becoming.", text:"A study can end with a single useful line. Sometimes that’s the part that survives the fire.", tag:"ash"},
  {id:"specimen", label:"Specimen", title:"The Specimen Room", line:"Lyssa zampa", text:"Follow the white line across the wings of the tropical swallowtail moth. Where the wings meet, four separate marks become a single gesture.", tag:"drawing"},
  {id:"dreams", label:"Dreams", title:"Dream Index", line:"What did the dark leave behind?", text:"A room, a name, the color of a wall. Begin with the one detail that outlasted sleep.", tag:"dreams"}
];

export const oracle = [
  "light | What are you willing to burn to find it? | chapel",
  "darkness | You are beginning to understand. | dreams",
  "el | He is still becoming. | mirror",
  "gamotwox | You know the other name. | specimen",
  "maiba | The first deviation was choosing yourself. | cocoon",
  "fear | Bring it with you. | ash",
  "home | Perhaps that is what we are building. | chapel",
  "nothing | Even silence leaves a trace. | mirror"
];

export function interpret(word:string, lines:string[]) {
  for (const row of lines) {
    const [key, reply, id] = row.split("|").map(part => part.trim());
    if(key && reply && key.toLowerCase() === word.trim().toLowerCase()){
      return {reply,room:rooms.find(room=>room.id===id)};
    }
  }
}
