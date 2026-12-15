export type Product={slug:string;name:string;category:string;length?:string;image:string;description:string;featured?:boolean};
const base='/catalogue/';
export const products:Product[]=[
{slug:'carving-wooden-walking-stick',name:'Carving Wooden Walking Stick',category:'Wooden Walking Sticks',length:'36 inches',image:base+'WhatsApp Image 2026-12-13 at 3.28.53 PM.jpeg',description:'A carved wooden walking stick from the Nagina catalogue.',featured:true},
{slug:'shaleela-laato-wooden-walking-stick',name:'Shaleela Laato Wooden Walking Stick',category:'Hand-Carved Walking Sticks',image:base+'WhatsApp Image 2026-12-13 at 3.28.53 PM (1).jpeg',description:'A traditional wooden walking stick with a distinctive crafted form.',featured:true},
{slug:'pipe-wala-khajoor-walking-stick',name:'Pipe Wala Khajoor Walking Stick',category:'Wooden Walking Sticks',image:base+'WhatsApp Image 2026-12-13 at 3.28.53 PM (2).jpeg',description:'A catalogue piece rooted in traditional walking stick craft.',featured:true},
{slug:'curved-handle-walking-stick',name:'Wooden Walking Stick with Curved Handle',category:'Classic Curved Handle Walking Sticks',image:base+'WhatsApp Image 2026-12-13 at 3.28.53 PM (3).jpeg',description:'A classic curved-handle silhouette for everyday carrying.',featured:true},
{slug:'wooden-walking-stick-3-feet',name:'Wooden Walking Stick — 3 Feet',category:'Wooden Walking Sticks',length:'3 feet',image:base+'WhatsApp Image 2026-12-13 at 3.28.54 PM.jpeg',description:'A simple, traditional wooden stick from the initial catalogue.'},
{slug:'bamboo-stick-bans-lathi',name:'Bamboo Stick (Bans Lathi)',category:'Bamboo Walking Sticks',length:'4 feet',image:base+'WhatsApp Image 2026-12-13 at 3.28.54 PM (1).jpeg',description:'A bamboo lathi from the Nagina catalogue.'},
{slug:'police-lathi',name:'Police Lathi',category:'Police Lathis',length:'4 feet',image:base+'WhatsApp Image 2026-12-13 at 3.28.54 PM (2).jpeg',description:'A traditional lathi catalogue piece.'},
{slug:'designer-handle-walking-stick',name:'Wooden Walking Stick with Designer Handle',category:'Wooden Walking Sticks',image:base+'WhatsApp Image 2026-12-13 at 3.28.55 PM.jpeg',description:'A wooden walking stick with a decorative handle.'},
{slug:'hand-carved-wooden-walking-stick',name:'Hand-Carved Wooden Walking Stick',category:'Hand-Carved Walking Sticks',image:base+'WhatsApp Image 2026-12-13 at 3.28.55 PM (1).jpeg',description:'A hand-carved catalogue piece.'},
{slug:'twisted-design-walking-stick',name:'Wooden Walking Stick with Twisted Design',category:'Wooden Walking Sticks',image:base+'WhatsApp Image 2026-12-13 at 3.28.55 PM (2).jpeg',description:'A wooden walking stick with a twisted design.'},
{slug:'classic-wooden-walking-stick',name:'Classic Wooden Walking Stick',category:'Wooden Walking Sticks',image:base+'WhatsApp Image 2026-12-13 at 3.28.56 PM.jpeg',description:'A classic wooden walking stick from the initial catalogue.'}
];
