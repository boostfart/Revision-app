/* Revision Quest: 1,000 additional questions (500 Maths, 500 Science). */
(function(){
const banks={Maths:{},Science:{}};
function put(s,t,q,a,w,e){const answer=String(a),wrong=[...new Set(w.map(String).filter(x=>x!==answer))].slice(0,3);while(wrong.length<3)wrong.push("None of these");const shift=(banks[s][t]||[]).length%4,opts=[...wrong];opts.splice(shift,0,answer);(banks[s][t]||=[]).push([q,opts,shift,e]);}
const fmt=n=>Number.isInteger(n)?String(n):String(Math.round(n*10)/10);
const wrong=n=>[n+1,n-1,n+2].map(fmt);
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let i=0;i<40;i++){let a=1+(i*7)%9,b=1+(i*5)%9,z=a+b;put("Maths","add1",a+" + "+b+" = ?",z,wrong(z),"Add the two single-digit numbers: "+a+" + "+b+" = "+z+".")}
for(let i=0;i<40;i++){let a=28+(i*19)%172,b=17+(i*13)%83,z=a+b;put("Maths","add2",a+" + "+b+" = ?",z,wrong(z),"Add the ones and tens, exchanging into the next column where needed. The total is "+z+".")}
for(let i=0;i<40;i++){let a=24+(i*17)%76,b=18+(i*29)%82;if(a%10+b%10<10)b+=10-(a%10+b%10);let z=a+b;put("Maths","addcarry",a+" + "+b+" = ?",z,wrong(z),"The ones total is at least ten, so exchange ten ones for one ten. The sum is "+z+".")}
for(let i=0;i<50;i++){let a=125+(i*31)%575,b=12+(i*19)%100,z=a-b;put("Maths","subtract",a+" − "+b+" = ?",z,wrong(z),"Subtract "+b+" from "+a+". The difference is "+z+".")}
for(let i=0;i<50;i++){let a=2+(i*7)%12,b=3+(i*11)%12,z=a*b;put("Maths","multiply",a+" × "+b+" = ?",z,wrong(z),"Multiplication is repeated addition: "+a+" groups of "+b+" make "+z+".")}
for(let i=0;i<40;i++){let d=2+(i*5)%12,n=3+(i*7)%24,z=d*n;put("Maths","division",z+" ÷ "+d+" = ?",n,wrong(n),"Division reverses multiplication: "+d+" × "+n+" = "+z+".")}
for(let i=0;i<50;i++){let d=2+(i*3)%9,n=1+(i*7)%(d-1),m=3+(i*11)%18,amount=d*m,z=n*m;put("Maths","fractions","What is "+n+"/"+d+" of "+amount+"?",z,wrong(z),"Divide "+amount+" by "+d+" to find one part, then multiply by "+n+".")}
for(let i=0;i<50;i++){let p=[5,10,15,20,25,30,40,50,60,75,80][i%11],base=[40,60,80,100,120,160,200,240,300,400][i%10],z=base*p/100;put("Maths","percent","What is "+p+"% of "+base+"?",fmt(z),wrong(z),"Multiply "+base+" by "+p+"/100 to get "+fmt(z)+".")}
for(let i=0;i<50;i++){let a=2+(i*3)%8,b=-8+(i*7)%17,x=-6+(i*5)%19,z=a*x+b,e=""+a+"x "+(b<0?"− "+Math.abs(b):"+ "+b)+" = "+z;put("Maths","algebra","Solve "+e+".",x,wrong(x),"Undo the constant, then divide by "+a+". The solution is x = "+x+".")}
for(let i=0;i<40;i++){let r=2+(i*3)%18,area=i%2===0,z=area?3.14*r*r:2*3.14*r,unit=area?" cm²":" cm";put("Maths","circles",area?"Find the area of a circle with radius "+r+" cm (use π = 3.14).":"Find the circumference of a circle with radius "+r+" cm (use π = 3.14).",fmt(z)+unit,[fmt(z+2)+unit,fmt(Math.max(.1,z-2))+unit,fmt(z/2)+unit],"Use "+(area?"area = πr²":"circumference = 2πr")+". Substitute r = "+r+".")}
for(let i=0;i<25;i++){let x=2+(i*3)%9,y=1+(i*5)%8;while(gcd(x,y)!==1)y++;let g=2+(i*7)%8;put("Maths","ratio","Simplify the ratio "+(x*g)+":"+(y*g)+".",x+":"+y,[(x+1)+":"+y,x+":"+(y+1),(x*g)+":"+y],"Divide both parts by their highest common factor, "+g+".")}
for(let i=0;i<25;i++){let v=[3+(i*3)%15,5+(i*7)%19,7+(i*11)%21,9+(i*13)%23,11+(i*17)%25].sort((a,b)=>a-b),mean=v.reduce((a,b)=>a+b,0)/5,median=v[2],useMean=i%2===0,z=useMean?fmt(mean):String(median);put("Maths", "statistics",useMean?"Find the mean of "+v.join(", ")+".":"Find the median of "+v.join(", ")+".",z,wrong(Number(z)),"For the "+(useMean?"mean, add the values and divide by 5":"median, order the values and select the middle one")+".")}
const facts={
cells:[
["Which structure controls most cell activities?","Nucleus",["Cell wall","Vacuole","Cell membrane"],"The nucleus contains genetic material and controls cell activities."],
["Which structure controls what enters and leaves a cell?","Cell membrane",["Cell wall","Cytoplasm","Mitochondrion"],"The cell membrane controls movement into and out of the cell."],
["Where does most aerobic respiration take place?","Mitochondria",["Ribosomes","Vacuoles","Chloroplasts"],"Mitochondria are the main site of aerobic respiration."],
["Where are proteins made?","Ribosomes",["Cell wall","Nucleus","Vacuole"],"Ribosomes join amino acids to make proteins."],
["Which structure supports plant cells?","Cellulose cell wall",["Cell membrane","Cytoplasm","Nuclear membrane"],"The cellulose cell wall supports and strengthens plant cells."],
["Which organelle contains chlorophyll?","Chloroplast",["Mitochondrion","Ribosome","Nucleus"],"Chloroplasts contain chlorophyll, which absorbs light."],
["What is found inside a plant cell's permanent vacuole?","Cell sap",["Haemoglobin","Chlorophyll only","Starch grains only"],"The permanent vacuole contains cell sap and helps maintain turgor."],
["Where do many cell chemical reactions take place?","Cytoplasm",["Cell wall","Chloroplast only","Cell membrane"],"Many chemical reactions occur in the cytoplasm."],
["Which feature may be found in bacterial cells?","Plasmid DNA",["A nucleus","Mitochondria","Chloroplasts"],"Bacteria can contain small circular DNA loops called plasmids."],
["Which statement about animal cells is correct?","They do not have a cellulose cell wall",["They always have chloroplasts","They have a large permanent vacuole","They have no cell membrane"],"Animal cells have a cell membrane but no cellulose cell wall or chloroplasts."]
],
organisation:[
["What is the correct order of organisation?","Cells → tissues → organs → organ systems",["Tissues → cells → organs → systems","Organs → cells → tissues → systems","Cells → organs → tissues → systems"],"Similar cells form tissues; tissues form organs; organs form organ systems."],
["What is a tissue?","A group of similar cells working together",["A group of organ systems","A single organelle","Unrelated organisms"],"A tissue is a group of similar cells carrying out a shared function."],
["What is an organ?","Different tissues working together",["A single cell","A group of identical organelles","A group of organisms"],"Organs contain different tissues that work together."],
["In which direction is the net movement during diffusion?","From higher to lower concentration",["From lower to higher concentration only","Against a gradient only","Only when energy is supplied"],"Diffusion is the net movement of particles down a concentration gradient."],
["What is osmosis?","Net movement of water through a partially permeable membrane",["Movement of any particles using energy","Movement of oxygen into blood only","Breakdown of glucose"],"Osmosis is net water movement through a partially permeable membrane."],
["What is active transport?","Movement against a concentration gradient using energy",["Movement down a gradient without energy","Movement of water only","Random movement with no membrane"],"Active transport uses energy to move substances against a concentration gradient."],
["Which enzyme breaks down starch?","Amylase",["Protease","Lipase","Catalase"],"Amylase breaks starch into smaller sugars."],
["Which enzyme breaks down proteins?","Protease",["Amylase","Lipase","Maltase"],"Proteases break proteins into amino acids."],
["Which enzyme breaks down lipids?","Lipase",["Amylase","Protease","Catalase"],"Lipase breaks lipids into fatty acids and glycerol."],
["Which blood component transports oxygen?","Red blood cells",["Platelets","White blood cells","Plasma proteins only"],"Red blood cells contain haemoglobin, which binds oxygen."]
],
atoms:[
["Which subatomic particle has a positive charge?","Proton",["Neutron","Electron","Photon"],"Protons have a positive relative charge."],
["Which subatomic particle is neutral?","Neutron",["Proton","Electron","Ion"],"Neutrons have no electrical charge."],
["Which subatomic particle has a negative charge?","Electron",["Proton","Neutron","Nucleus"],"Electrons have a negative relative charge."],
["Where are protons and neutrons found?","In the nucleus",["In electron shells","Outside the atom","Only in chemical bonds"],"The nucleus contains protons and neutrons."],
["What does the atomic number tell you?","The number of protons",["The number of neutrons only","The number of shells","The number of compounds"],"Atomic number equals the number of protons."],
["How do you calculate the number of neutrons?","Mass number minus atomic number",["Atomic number minus mass number","Mass number plus atomic number","Electrons divided by protons"],"Neutrons = mass number − atomic number."],
["What is an isotope?","Atoms of the same element with different numbers of neutrons",["Atoms with different proton numbers","A charged molecule","A mixture of elements"],"Isotopes have the same proton number but different neutron numbers."],
["What happens when an atom loses electrons?","It becomes a positive ion",["It becomes a negative ion","It becomes a neutron","Its proton number changes"],"Losing negative electrons leaves an overall positive charge."],
["Why are noble gases generally unreactive?","They have full outer electron shells",["They have no electrons","They have no nucleus","They are all liquids"],"A full outer shell makes noble gases stable."],
["What do elements in the same main-group column share?","The same number of outer-shell electrons",["The same mass number","The same number of neutrons","The same number of shells"],"For main-group elements, group number relates to outer-shell electrons."]
],
reactions:[
["What are the starting substances in a reaction called?","Reactants",["Products","Catalysts","Solvents"],"Reactants are present before a chemical reaction."],
["What are the substances made in a reaction called?","Products",["Reactants","Isotopes","Mixtures"],"Products are the new substances formed."],
["What does a catalyst do?","Increases reaction rate without being used up",["Stops all reactions","Changes products into reactants","Always acts as a fuel"],"A catalyst provides an alternative pathway with lower activation energy."],
["What is an exothermic reaction?","A reaction that transfers energy to the surroundings",["A reaction that always absorbs energy","A reaction with no energy transfer","A reaction only in water"],"Exothermic reactions release energy to the surroundings."],
["What is an endothermic reaction?","A reaction that takes in energy from the surroundings",["A reaction that releases heat","A reaction with no energy change","A reaction that always makes light"],"Endothermic reactions absorb energy from the surroundings."],
["Which gas forms when an acid reacts with a reactive metal?","Hydrogen",["Oxygen","Nitrogen","Carbon dioxide"],"Acid + metal → salt + hydrogen."],
["What is the pH of a neutral solution at room temperature?","7",["0","1","14"],"A neutral solution has pH 7 at room temperature."],
["What forms when an acid reacts with an alkali?","A salt and water",["Hydrogen and oxygen","A metal and carbon dioxide","Only water vapour"],"Neutralisation produces a salt and water."],
["What does conservation of mass mean in a closed system?","Total mass stays the same",["Products always have more mass","Reactants disappear","Atoms are created"],"Atoms are rearranged, not created or destroyed."],
["What is oxidation commonly described as in terms of oxygen?","Gain of oxygen",["Loss of oxygen","Gain of neutrons","Loss of protons"],"At this level, oxidation can be described as gain of oxygen."]
],
forces:[
["What is the unit of force?","Newton (N)",["Joule (J)","Watt (W)","Pascal (Pa)"],"Force is measured in newtons."],
["Which equation links force, mass and acceleration?","F = m × a",["F = m ÷ a","F = a ÷ m","F = m + a"],"Resultant force equals mass multiplied by acceleration."],
["What is the weight of a 2 kg object if g = 10 N/kg?","20 N",["2 N","5 N","200 N"],"Weight = mass × gravitational field strength = 2 × 10 = 20 N."],
["How are mass and weight different?","Mass is measured in kg; weight is a force measured in N",["Both are forces measured in N","Mass changes with location but weight does not","Weight is measured in kg"],"Mass is amount of matter; weight is gravitational force."],
["What is the resultant force if 10 N right and 6 N left act?","4 N to the right",["16 N to the left","4 N to the left","0 N"],"Opposing forces subtract: 10 − 6 = 4 N right."],
["What happens if resultant force is zero?","Velocity stays constant",["The object must speed up","It must stop instantly","Its mass becomes zero"],"Zero resultant force means no acceleration."],
["What is friction?","A force that opposes motion between surfaces in contact",["A force that always speeds objects up","A type of mass","A force only in space"],"Friction opposes relative motion between surfaces."],
["What is the unit of speed?","Metres per second (m/s)",["Kilograms (kg)","Newtons (N)","Joules (J)"],"Speed is commonly measured in metres per second."],
["How is average speed calculated?","Distance ÷ time",["Time ÷ distance","Distance × time","Mass × acceleration"],"Average speed = total distance divided by total time."],
["What does the gradient of a distance–time graph show?","Speed",["Mass","Force","Energy"],"Gradient is change in distance divided by change in time."]
],
energy:[
["What is the unit of energy?","Joule (J)",["Newton (N)","Watt (W)","Ampere (A)"],"Energy is measured in joules."],
["Which equation links power, energy and time?","Power = energy ÷ time",["Power = energy × time","Power = time ÷ energy","Power = mass × speed"],"Power is the rate of energy transfer: P = E/t."],
["What is the unit of power?","Watt (W)",["Joule (J)","Newton (N)","Volt (V)"],"Power is measured in watts; one watt is one joule per second."],
["Which energy store increases when an object is lifted?","Gravitational potential",["Chemical only","Nuclear","Elastic only"],"Lifting increases the gravitational potential energy store."],
["Which equation gives gravitational potential energy change?","ΔGPE = m × g × h",["ΔGPE = m ÷ g × h","ΔGPE = m × h ÷ g","ΔGPE = g ÷ m × h"],"Change in GPE = mass × gravitational field strength × height change."],
["Which equation gives kinetic energy?","KE = ½ × m × v²",["KE = m × v","KE = m × g × h","KE = ½ × m × v"],"Kinetic energy is half the mass multiplied by speed squared."],
["What does efficiency compare?","Useful energy output with total energy input",["Mass with volume","Distance with time","Voltage with current only"],"Efficiency = useful output energy ÷ total input energy."],
["What happens to wasted energy in many real systems?","It is dissipated to the surroundings, often by heating",["It disappears","It is destroyed","It becomes mass"],"Energy is conserved but transferred to less useful stores."],
["What is the law of conservation of energy?","Energy cannot be created or destroyed, only transferred",["Energy is always used up","Energy appears from nothing","Energy is destroyed by friction"],"Total energy remains constant as it is transferred between stores."],
["What is the main energy pathway in a battery-powered lamp?","Chemical → electrical → light and thermal",["Thermal → nuclear → sound","Kinetic → chemical only","Light → gravitational"],"The battery transfers energy electrically to the lamp, which emits light and heat."]
],
electricity:[
["What is the unit of electric current?","Ampere (A)",["Volt (V)","Ohm (Ω)","Watt (W)"],"Current is measured in amperes."],
["What is the unit of potential difference?","Volt (V)",["Ampere (A)","Joule (J)","Ohm (Ω)"],"Potential difference is measured in volts."],
["Which equation is Ohm's law?","V = I × R",["V = I ÷ R","V = R ÷ I","V = I + R"],"Potential difference equals current multiplied by resistance."],
["What is the unit of resistance?","Ohm (Ω)",["Volt (V)","Ampere (A)","Coulomb (C)"],"Resistance is measured in ohms."],
["Which equation links electrical power, voltage and current?","P = V × I",["P = V ÷ I","P = I ÷ V","P = V + I"],"Electrical power equals potential difference multiplied by current."],
["What happens to current at a circuit junction?","Total current in equals total current out",["Current is used up","Current doubles automatically","Current becomes voltage"],"Charge is conserved at a junction."],
["What is true about components in series?","The same current flows through each component",["Each has a different current","There are multiple branches","Current is always zero"],"A series circuit has one path, so current is the same throughout."],
["What happens to total resistance when resistors are added in series?","It increases",["It decreases to zero","It is always unchanged","It becomes negative"],"Series resistances add together."],
["What is the function of a fuse?","It breaks the circuit if current becomes too large",["It increases voltage","It stores charge","It measures resistance"],"A fuse melts and breaks the circuit when current is excessive."],
["What does an ammeter measure?","Current",["Potential difference","Resistance","Power"],"An ammeter measures current and is connected in series."]
],
waves:[
["What is the unit of frequency?","Hertz (Hz)",["Metres (m)","Seconds (s)","Joules (J)"],"Frequency is the number of complete waves per second."],
["Which equation links wave speed, frequency and wavelength?","Wave speed = frequency × wavelength",["Wave speed = frequency ÷ wavelength","Wave speed = wavelength ÷ frequency","Wave speed = frequency + wavelength"],"Wave speed v = fλ."],
["What is the amplitude of a wave?","Maximum displacement from equilibrium",["Distance between crests","Number of waves per second","Time for one wave"],"Amplitude is the maximum displacement from the equilibrium position."],
["What is wavelength?","Distance between matching points on consecutive waves",["Height of a wave","Number of waves per second","Time for one oscillation"],"Wavelength is the distance between equivalent points such as crest to crest."],
["What is the period of a wave?","Time for one complete cycle",["Distance between crests","Wave amplitude","Number of cycles per second"],"The period is the time for one complete oscillation."],
["Which type of wave can travel through a vacuum?","Electromagnetic waves",["Sound waves","Water waves","Seismic S-waves"],"Electromagnetic waves do not need a medium."],
["What happens to pitch when sound frequency increases?","Pitch increases",["Pitch decreases","It becomes electromagnetic","Speed must double"],"Higher frequency sound is heard as a higher pitch."],
["What happens when a wave is reflected?","It changes direction at a boundary",["It stops existing","Its frequency becomes zero","It turns into a particle"],"Reflection occurs when a wave bounces off a boundary."],
["What is the approximate speed of sound in air?","About 340 m/s",["About 3 m/s","About 3,000,000 m/s","About 300,000,000 m/s"],"Sound travels through air at roughly 340 m/s at room temperature."],
["How are frequency and period related?","Period = 1 ÷ frequency",["Period = frequency × 2","Period = frequency + 1","Period = frequency ÷ wavelength"],"Frequency and period are reciprocals: T = 1/f."]
],
photosynthesis:[
["Which substances are raw materials for photosynthesis?","Carbon dioxide and water",["Oxygen and glucose","Nitrogen and oxygen","Glucose and minerals"],"Photosynthesis uses carbon dioxide and water to make glucose and oxygen."],
["Which gas is released during photosynthesis?","Oxygen",["Carbon dioxide","Nitrogen","Hydrogen"],"Oxygen is released as a product of photosynthesis."],
["Where does photosynthesis take place?","Chloroplasts",["Mitochondria","Nucleus","Ribosomes"],"Photosynthesis takes place in chloroplasts."],
["What is the role of chlorophyll?","It absorbs light energy",["It absorbs mineral ions","It stores genetic information","It breaks down proteins"],"Chlorophyll absorbs the light energy needed for photosynthesis."],
["Which factor can limit photosynthesis?","Light intensity",["Colour of the pot","Plant height only","Number of petals"],"Light intensity, carbon dioxide concentration and temperature can be limiting factors."],
["What happens when a limiting carbon dioxide concentration increases?","The rate rises until another factor becomes limiting",["The rate becomes zero","The rate always decreases","The plant stops absorbing light"],"Increasing a limiting factor raises the rate until another factor limits it."],
["Why do leaves have a large surface area?","To absorb more light",["To stop all gas exchange","To prevent water entering roots","To store all DNA"],"A broad leaf surface helps capture light."],
["What is the function of stomata?","Allow gas exchange",["Absorb minerals from soil","Transport sugars through roots","Make seeds"],"Stomata are pores that allow gases to diffuse in and out."],
["Which tissue transports water through a plant?","Xylem",["Phloem","Epidermis only","Palisade mesophyll"],"Xylem transports water and mineral ions from roots."],
["Which tissue transports dissolved sugars around a plant?","Phloem",["Xylem","Root hair cells","Stomata"],"Phloem transports dissolved sugars around the plant."]
],
ecology:[
["What is a producer in a food chain?","An organism that makes its own food, usually by photosynthesis",["An organism that eats only animals","An organism that breaks down rocks","An organism that eats dead matter only"],"Producers convert light energy into chemical energy stored in biomass."],
["What is a primary consumer?","An organism that eats producers",["An organism that makes its own food","An organism that eats only secondary consumers","A decomposer"],"Primary consumers feed directly on producers."],
["What is a decomposer?","An organism that breaks down dead material and waste",["An organism that produces sunlight","An organism that only eats living plants","A producer"],"Bacteria and fungi recycle nutrients by breaking down dead material."],
["Why is less energy available at higher trophic levels?","Energy is transferred to surroundings and used in life processes",["Energy is created at every level","All biomass is eaten","Energy is not conserved"],"Energy is lost through respiration, movement, waste and uneaten material."],
["What is biodiversity?","The variety of different species in an area",["Number of rocks in a habitat","Mass of one organism","Amount of rainfall only"],"Biodiversity describes the variety of living organisms in an area."],
["What is a habitat?","The place where an organism lives",["The organism's DNA sequence","A food chain only","Total mass of an ecosystem"],"A habitat is the natural place where an organism lives."],
["Why are quadrats used in ecology?","To estimate abundance or distribution of organisms",["To measure wind speed","To identify rock age","To measure blood pressure"],"Quadrats sample plants or slow-moving organisms."],
["What is a food web?","A network of interconnected food chains",["A single organism","A diagram of the water cycle","A list of abiotic factors"],"A food web shows connected feeding relationships in an ecosystem."],
["Which is an abiotic factor?","Light intensity",["Predation","Competition","Disease"],"Abiotic factors are non-living influences such as light, temperature and water."],
["Which is a biotic factor?","Competition between organisms",["Temperature","Light intensity","Soil pH"],"Biotic factors are living influences such as competition, predation and disease."]
]
};
for(const [topic,items] of Object.entries(facts)){for(const [q,a,w,e] of items){put("Science",topic,q,a,w,e);["Choose the correct statement: ","A student is revising this idea. ","Which answer would earn the mark? ","Select the scientifically accurate answer. "].forEach(prefix=>put("Science",topic,prefix+q,a,w,e));}}
function replaceAt(topic,index,q,a,w,e){const shift=index%4,wrong=w.slice(0,3).map(String),opts=[...wrong];opts.splice(shift,0,String(a));banks.Science[topic][index]=[q,opts,shift,e];}
for(let i=0;i<10;i++){
let image=20+i*5,mag=100+i*50,actual=image/mag;replaceAt("cells",i,"A cell image is "+image+" mm long at ×"+mag+" magnification. What is its actual length?",fmt(actual)+" mm",[fmt(actual*10)+" mm",fmt(actual/10)+" mm",fmt(actual+1)+" mm"],"Actual size = image size ÷ magnification = "+image+" ÷ "+mag+" = "+fmt(actual)+" mm.");
let mass=2+i*2,acc=1+i,force=mass*acc;replaceAt("forces",i,"A "+mass+" kg trolley accelerates at "+acc+" m/s². What is the resultant force?",force+" N",[(force+5)+" N",Math.max(1,force-5)+" N",(mass+acc)+" N"],"F = m × a = "+mass+" × "+acc+" = "+force+" N.");
let volts=6+i*3,current=2+i,res=volts/current;replaceAt("electricity",i,"A component has "+volts+" V across it and a current of "+current+" A. What is its resistance?",fmt(res)+" Ω",[fmt(res+2)+" Ω",fmt(Math.max(.1,res-1))+" Ω",fmt(volts+current)+" Ω"],"R = V ÷ I = "+volts+" ÷ "+current+" = "+fmt(res)+" Ω.");
let freq=2+i,wave=1+i*.5,speed=freq*wave;replaceAt("waves",i,"A wave has frequency "+freq+" Hz and wavelength "+fmt(wave)+" m. What is its speed?",fmt(speed)+" m/s",[fmt(speed+2)+" m/s",fmt(speed/2)+" m/s",fmt(freq+wave)+" m/s"],"Wave speed = frequency × wavelength = "+freq+" × "+fmt(wave)+" = "+fmt(speed)+" m/s.");
let energy=100+i*50,time=2+i,power=energy/time;replaceAt("energy",i,"A device transfers "+energy+" J in "+time+" s. What is its power?",fmt(power)+" W",[fmt(power+10)+" W",fmt(power/2)+" W",fmt(energy+time)+" W"],"Power = energy ÷ time = "+energy+" ÷ "+time+" = "+fmt(power)+" W.");
}
const counts=Object.fromEntries(Object.entries(banks).map(([s,topics])=>[s,Object.values(topics).reduce((n,a)=>n+a.length,0)]));
if(counts.Maths!==500||counts.Science!==500)throw Error("Count mismatch "+JSON.stringify(counts));
subjects.Maths.branches["Number foundations"].push({id:"division",name:"Division",desc:"Divide numbers and use inverse operations.",qs:[],requires:"multiply"});
subjects.Maths.branches["Fractions & measures"].push({id:"ratio",name:"Ratio",desc:"Simplify ratios and compare quantities.",qs:[],requires:"fractions"});
subjects.Maths.branches["Statistics & probability"] ||= [];\nsubjects.Maths.branches["Statistics & probability"].push({id:"statistics",name:"Statistics",desc:"Calculate averages and interpret data.",qs:[],requires:"percent"});
subjects.Science.branches.Biology.push({id:"photosynthesis",name:"Photosynthesis",desc:"Explain how plants transfer light energy into chemical energy.",qs:[],requires:"cells"},{id:"ecology",name:"Ecology",desc:"Understand food chains, ecosystems and biodiversity.",qs:[],requires:"organisation"});
subjects.Science.branches.Physics.push({id:"electricity",name:"Electricity",desc:"Understand current, potential difference and resistance.",qs:[],requires:"energy"},{id:"waves",name:"Waves",desc:"Understand wave properties and behaviour.",qs:[],requires:"energy"});
const all=Object.values(subjects).flatMap(s=>Object.values(s.branches).flat());
for(const [id,list] of Object.entries(banks.Maths).concat(Object.entries(banks.Science))){const skill=all.find(x=>x.id===id);if(!skill)throw Error("Missing topic "+id);skill.qs.push(...list);}
window.REVISION_QUESTION_BANK_COUNTS=counts;
})();
if (typeof renderDashboard === 'function') renderDashboard();
