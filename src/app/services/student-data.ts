export enum StudentClass {
  Math = 'Math',
  Science = 'Science',
  History = 'History',
  Art = 'Art',
  PE = 'PE',
  Literature = 'Literature',
  Magic = 'Magic',
  Potions = 'Potions',
  Charms = 'Charms',
  Quidditch = 'Quidditch',
  Astronomy = 'Astronomy',
  Herbology = 'Herbology',
  DarkArts = 'Dark Arts',
  DefenseAgainstDarkArts = 'Defense Against Dark Arts',
  MartialArts = 'Martial Arts',
  Journalism = 'Journalism',
  Charm = 'Charm',
  MagicalCreatures = 'Magical Creatures'
}

export interface Student {
  id: number;
  name: string;
  age: number;
  grade: string;
  status: 'active' | 'inactive' | 'pending';
  email: string;
  city: string;
  classes?: StudentClass[];
}


//SIMULACIJA PODATKOVNA BAZA

export const STUDENTS: Student[] = [
  { id: 1, name: 'Peter Parker', age: 16, grade: 'A', status: 'active', email: 'peter.parker@example.com', city: 'New York', classes: [StudentClass.Math, StudentClass.Science] },
  { id: 2, name: 'Mary Jane', age: 16, grade: 'B+', status: 'pending', email: 'mary.jane@example.com', city: 'New York', classes: [StudentClass.History, StudentClass.Art] },
  { id: 3, name: 'Harry Osborn', age: 17, grade: 'A-', status: 'inactive', email: 'harry.osborn@example.com', city: 'New York', classes: [StudentClass.PE, StudentClass.Literature] },
  { id: 4, name: 'Gwen Stacy', age: 16, grade: 'A+', status: 'active', email: 'gwen.stacy@example.com', city: 'New York', classes: [StudentClass.Math, StudentClass.Art] },
  { id: 5, name: 'Miles Morales', age: 15, grade: 'A', status: 'active', email: 'miles.morales@example.com', city: 'Brooklyn', classes: [StudentClass.Science, StudentClass.PE] },
  { id: 6, name: 'Norman Osborn', age: 18, grade: 'B', status: 'inactive', email: 'norman.osborn@example.com', city: 'New York', classes: [StudentClass.Literature, StudentClass.History] },
  { id: 7, name: 'Flash Thompson', age: 17, grade: 'B+', status: 'pending', email: 'flash.thompson@example.com', city: 'Queens', classes: [StudentClass.PE, StudentClass.Math] },
  { id: 8, name: 'Betty Brant', age: 16, grade: 'A-', status: 'active', email: 'betty.brant@example.com', city: 'New York', classes: [StudentClass.Art, StudentClass.Science] },
  { id: 9, name: 'J. Jonah Jameson', age: 45, grade: 'C', status: 'active', email: 'jj.jameson@example.com', city: 'New York', classes: [StudentClass.History] },
  { id: 10, name: 'Felicia Hardy', age: 17, grade: 'B', status: 'inactive', email: 'felicia.hardy@example.com', city: 'New York', classes: [StudentClass.Math, StudentClass.PE] },
  { id: 11, name: 'Sandman', age: 20, grade: 'C+', status: 'active', email: 'sandman@example.com', city: 'New York', classes: [StudentClass.Science] },
  { id: 12, name: 'Electro', age: 21, grade: 'B-', status: 'inactive', email: 'electro@example.com', city: 'New York', classes: [StudentClass.Math, StudentClass.History] },
  { id: 13, name: 'Green Goblin', age: 19, grade: 'A-', status: 'pending', email: 'green.goblin@example.com', city: 'New York', classes: [StudentClass.PE, StudentClass.Art] },
  { id: 14, name: 'Venom', age: 22, grade: 'B+', status: 'active', email: 'venom@example.com', city: 'New York', classes: [StudentClass.Literature, StudentClass.Science] },
  { id: 15, name: 'Doctor Octopus', age: 35, grade: 'B', status: 'active', email: 'doc.oc@example.com', city: 'New York', classes: [StudentClass.Math, StudentClass.Science] },
  { id: 16, name: 'Lizard', age: 28, grade: 'C+', status: 'pending', email: 'lizard@example.com', city: 'New York', classes: [StudentClass.PE, StudentClass.History] },
  { id: 17, name: 'Vulture', age: 30, grade: 'B', status: 'inactive', email: 'vulture@example.com', city: 'New York', classes: [StudentClass.Science] },
  { id: 18, name: 'Shocker', age: 25, grade: 'B-', status: 'active', email: 'shocker@example.com', city: 'New York', classes: [StudentClass.Math, StudentClass.PE] },
  { id: 19, name: 'Mysterio', age: 29, grade: 'B+', status: 'pending', email: 'mysterio@example.com', city: 'New York', classes: [StudentClass.Art, StudentClass.Literature] },
  { id: 20, name: 'Rhino', age: 27, grade: 'C+', status: 'active', email: 'rhino@example.com', city: 'New York', classes: [StudentClass.History, StudentClass.PE] },
  { id: 21, name: 'Black Cat', age: 18, grade: 'A', status: 'active', email: 'black.cat@example.com', city: 'New York', classes: [StudentClass.Math, StudentClass.Charms] },
  { id: 22, name: 'Silver Sable', age: 22, grade: 'B+', status: 'inactive', email: 'silver.sable@example.com', city: 'New York', classes: [StudentClass.Magic, StudentClass.DefenseAgainstDarkArts] },
  { id: 23, name: 'Kingpin', age: 40, grade: 'C', status: 'pending', email: 'kingpin@example.com', city: 'New York', classes: [StudentClass.Literature] },
  { id: 24, name: 'Cloak', age: 21, grade: 'B-', status: 'active', email: 'cloak@example.com', city: 'New York', classes: [StudentClass.MagicalCreatures, StudentClass.Herbology] },
  { id: 25, name: 'Dagger', age: 20, grade: 'B+', status: 'active', email: 'dagger@example.com', city: 'New York', classes: [StudentClass.Potions, StudentClass.Charms] },
  { id: 26, name: 'Jessica Drew', age: 19, grade: 'A-', status: 'pending', email: 'jessica.drew@example.com', city: 'New York', classes: [StudentClass.Magic, StudentClass.MartialArts] },
  { id: 27, name: 'Hydro-Man', age: 23, grade: 'C+', status: 'inactive', email: 'hydroman@example.com', city: 'New York', classes: [StudentClass.Math] },
  { id: 28, name: 'Chameleon', age: 21, grade: 'B', status: 'active', email: 'chameleon@example.com', city: 'New York', classes: [StudentClass.Science, StudentClass.Art] },
  { id: 29, name: 'Scorpion', age: 26, grade: 'B+', status: 'pending', email: 'scorpion@example.com', city: 'New York', classes: [StudentClass.History, StudentClass.PE] },
  { id: 30, name: 'Kraven', age: 28, grade: 'A-', status: 'active', email: 'kraven@example.com', city: 'New York', classes: [StudentClass.Literature, StudentClass.Magic] },
  { id: 31, name: 'Morbius', age: 33, grade: 'B', status: 'inactive', email: 'morbius@example.com', city: 'New York', classes: [StudentClass.Potions, StudentClass.Charms] },
  { id: 32, name: 'Gargoyle', age: 35, grade: 'C+', status: 'active', email: 'gargoyle@example.com', city: 'New York', classes: [StudentClass.MartialArts, StudentClass.Magic] },
  { id: 33, name: 'Hydra', age: 29, grade: 'B-', status: 'pending', email: 'hydra@example.com', city: 'New York', classes: [StudentClass.MagicalCreatures] },
  { id: 34, name: 'Black Widow', age: 25, grade: 'A', status: 'active', email: 'black.widow@example.com', city: 'New York', classes: [StudentClass.DefenseAgainstDarkArts, StudentClass.Magic] },
  { id: 35, name: 'Hawkeye', age: 27, grade: 'B+', status: 'inactive', email: 'hawkeye@example.com', city: 'New York', classes: [StudentClass.MartialArts, StudentClass.PE] },
  { id: 36, name: 'Iron Man', age: 30, grade: 'A-', status: 'active', email: 'iron.man@example.com', city: 'New York', classes: [StudentClass.Magic, StudentClass.Science] },
  { id: 37, name: 'Captain America', age: 32, grade: 'B', status: 'pending', email: 'capt.america@example.com', city: 'New York', classes: [StudentClass.MartialArts, StudentClass.History] },
  { id: 38, name: 'Thor', age: 28, grade: 'B+', status: 'active', email: 'thor@example.com', city: 'Asgard', classes: [StudentClass.Magic, StudentClass.MartialArts] },
  { id: 39, name: 'Loki', age: 31, grade: 'A-', status: 'inactive', email: 'loki@example.com', city: 'Asgard', classes: [StudentClass.Magic, StudentClass.DarkArts] },
  { id: 40, name: 'Hulk', age: 33, grade: 'C+', status: 'active', email: 'hulk@example.com', city: 'New York', classes: [StudentClass.Science, StudentClass.MartialArts] },
  { id: 41, name: 'Black Panther', age: 29, grade: 'B', status: 'pending', email: 'black.panther@example.com', city: 'Wakanda', classes: [StudentClass.MartialArts, StudentClass.DefenseAgainstDarkArts] },
  { id: 42, name: 'Spider-Gwen', age: 17, grade: 'A', status: 'active', email: 'spider.gwen@example.com', city: 'New York', classes: [StudentClass.Math, StudentClass.Charms] },
  { id: 43, name: 'Doctor Strange', age: 35, grade: 'A-', status: 'active', email: 'doctor.strange@example.com', city: 'New York', classes: [StudentClass.Magic, StudentClass.DarkArts] },
  { id: 44, name: 'Wanda Maximoff', age: 28, grade: 'B+', status: 'pending', email: 'wanda.maximoff@example.com', city: 'New York', classes: [StudentClass.Magic, StudentClass.Charm] },
  { id: 45, name: 'Vision', age: 30, grade: 'B', status: 'active', email: 'vision@example.com', city: 'New York', classes: [StudentClass.Science, StudentClass.Magic] },
  { id: 46, name: 'Falcon', age: 27, grade: 'B+', status: 'inactive', email: 'falcon@example.com', city: 'New York', classes: [StudentClass.MartialArts, StudentClass.PE] },
  { id: 47, name: 'Scarlet Witch', age: 26, grade: 'A-', status: 'active', email: 'scarlet.witch@example.com', city: 'New York', classes: [StudentClass.Magic, StudentClass.DarkArts] },
  { id: 48, name: 'Ant-Man', age: 29, grade: 'B', status: 'pending', email: 'ant.man@example.com', city: 'New York', classes: [StudentClass.Science, StudentClass.PE] },
  { id: 49, name: 'Wasp', age: 28, grade: 'B+', status: 'active', email: 'wasp@example.com', city: 'New York', classes: [StudentClass.Magic, StudentClass.Science] },
  { id: 50, name: 'Hawkeye II', age: 27, grade: 'A-', status: 'active', email: 'hawkeye2@example.com', city: 'New York', classes: [StudentClass.MartialArts, StudentClass.PE] },
];