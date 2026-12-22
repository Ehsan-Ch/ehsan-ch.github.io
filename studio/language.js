export function matchLocale(preferences,entries){
 const map=new Map();for(const l of entries)for(const tag of [l.id,...l.aliases])map.set(tag.toLowerCase(),l);
 for(const requested of preferences||[]){const pieces=String(requested).toLowerCase().split('-');while(pieces.length){const match=map.get(pieces.join('-'));if(match)return match;pieces.pop();}}
 return null;
}
