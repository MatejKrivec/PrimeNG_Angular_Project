export interface Student {
  id: number;
  name: string;
  age: number;
  grade: string;
  status: 'active' | 'inactive' | 'pending';
  email: string;
  city: string;
}


//SIMULACIJA PODATKOVNA BAZA

export const STUDENTS: Student[] = [
  { id: 1, name: 'Peter Parker', age: 16, grade: 'A', status: 'active', email: 'peter.parker@example.com', city: 'New York' },
  { id: 2, name: 'Mary Jane', age: 16, grade: 'B+', status: 'pending', email: 'mary.jane@example.com', city: 'New York' },
  { id: 3, name: 'Harry Osborn', age: 17, grade: 'A-', status: 'inactive', email: 'harry.osborn@example.com', city: 'New York' },
  { id: 4, name: 'Gwen Stacy', age: 16, grade: 'A+', status: 'active', email: 'gwen.stacy@example.com', city: 'New York' },
  { id: 5, name: 'Miles Morales', age: 15, grade: 'A', status: 'active', email: 'miles.morales@example.com', city: 'Brooklyn' },
  { id: 6, name: 'Norman Osborn', age: 18, grade: 'B', status: 'inactive', email: 'norman.osborn@example.com', city: 'New York' },
  { id: 7, name: 'Flash Thompson', age: 17, grade: 'B+', status: 'pending', email: 'flash.thompson@example.com', city: 'Queens' },
  { id: 8, name: 'Betty Brant', age: 16, grade: 'A-', status: 'active', email: 'betty.brant@example.com', city: 'New York' },
  { id: 9, name: 'J. Jonah Jameson', age: 45, grade: 'C', status: 'active', email: 'jj.jameson@example.com', city: 'New York' },
  { id: 10, name: 'Felicia Hardy', age: 17, grade: 'B', status: 'inactive', email: 'felicia.hardy@example.com', city: 'New York' },
  { id: 11, name: 'Sandman', age: 20, grade: 'C+', status: 'active', email: 'sandman@example.com', city: 'New York' },
  { id: 12, name: 'Electro', age: 21, grade: 'B-', status: 'inactive', email: 'electro@example.com', city: 'New York' },
  { id: 13, name: 'Green Goblin', age: 19, grade: 'A-', status: 'pending', email: 'green.goblin@example.com', city: 'New York' },
  { id: 14, name: 'Venom', age: 22, grade: 'B+', status: 'active', email: 'venom@example.com', city: 'New York' },
  { id: 15, name: 'Doctor Octopus', age: 35, grade: 'B', status: 'active', email: 'doc.oc@example.com', city: 'New York' },
  { id: 16, name: 'Lizard', age: 28, grade: 'C+', status: 'pending', email: 'lizard@example.com', city: 'New York' },
  { id: 17, name: 'Vulture', age: 30, grade: 'B', status: 'inactive', email: 'vulture@example.com', city: 'New York' },
  { id: 18, name: 'Shocker', age: 25, grade: 'B-', status: 'active', email: 'shocker@example.com', city: 'New York' },
  { id: 19, name: 'Mysterio', age: 29, grade: 'B+', status: 'pending', email: 'mysterio@example.com', city: 'New York' },
  { id: 20, name: 'Rhino', age: 27, grade: 'C+', status: 'active', email: 'rhino@example.com', city: 'New York' },
  { id: 21, name: 'Harry Hudson', age: 16, grade: 'B+', status: 'active', email: 'harry.hudson@example.com', city: 'New York' },
  { id: 22, name: 'Liz Allan', age: 16, grade: 'A', status: 'pending', email: 'liz.allan@example.com', city: 'New York' },
  { id: 23, name: 'Ned Leeds', age: 16, grade: 'B+', status: 'active', email: 'ned.leeds@example.com', city: 'Queens' },
  { id: 24, name: 'Michelle Jones', age: 16, grade: 'A-', status: 'active', email: 'mjones@example.com', city: 'Brooklyn' },
  { id: 25, name: 'Flash Gordon', age: 17, grade: 'B', status: 'pending', email: 'flash.gordon@example.com', city: 'New York' },
  { id: 26, name: 'Harry Potter', age: 16, grade: 'A', status: 'active', email: 'harry.potter@example.com', city: 'London' },
  { id: 27, name: 'Hermione Granger', age: 16, grade: 'A+', status: 'active', email: 'hermione@example.com', city: 'London' },
  { id: 28, name: 'Ron Weasley', age: 16, grade: 'B+', status: 'pending', email: 'ron.weasley@example.com', city: 'London' },
  { id: 29, name: 'Draco Malfoy', age: 16, grade: 'B', status: 'inactive', email: 'draco.malfoy@example.com', city: 'London' },
  { id: 30, name: 'Luna Lovegood', age: 16, grade: 'A-', status: 'active', email: 'luna.lovegood@example.com', city: 'London' },
  { id: 31, name: 'Neville Longbottom', age: 16, grade: 'B+', status: 'active', email: 'neville.longbottom@example.com', city: 'London' },
  { id: 32, name: 'Severus Snape', age: 35, grade: 'B', status: 'inactive', email: 'severus.snape@example.com', city: 'London' },
  { id: 33, name: 'Sirius Black', age: 36, grade: 'A', status: 'active', email: 'sirius.black@example.com', city: 'London' },
  { id: 34, name: 'Remus Lupin', age: 36, grade: 'A-', status: 'active', email: 'remus.lupin@example.com', city: 'London' },
  { id: 35, name: 'Bellatrix Lestrange', age: 34, grade: 'B+', status: 'pending', email: 'bellatrix@example.com', city: 'London' },
  { id: 36, name: 'Lucius Malfoy', age: 40, grade: 'B', status: 'inactive', email: 'lucius.malfoy@example.com', city: 'London' },
  { id: 37, name: 'Ginny Weasley', age: 15, grade: 'A', status: 'active', email: 'ginny.weasley@example.com', city: 'London' },
  { id: 38, name: 'Fred Weasley', age: 17, grade: 'B+', status: 'active', email: 'fred.weasley@example.com', city: 'London' },
  { id: 39, name: 'George Weasley', age: 17, grade: 'B+', status: 'active', email: 'george.weasley@example.com', city: 'London' },
  { id: 40, name: 'Cho Chang', age: 16, grade: 'A-', status: 'pending', email: 'cho.chang@example.com', city: 'London' },
  { id: 41, name: 'Cedric Diggory', age: 17, grade: 'A', status: 'active', email: 'cedric.diggory@example.com', city: 'London' },
  { id: 42, name: 'Viktor Krum', age: 17, grade: 'B+', status: 'inactive', email: 'viktor.krum@example.com', city: 'Bulgaria' },
  { id: 43, name: 'Fleur Delacour', age: 17, grade: 'A-', status: 'active', email: 'fleur.delacour@example.com', city: 'France' },
  { id: 44, name: 'Cedric Blake', age: 17, grade: 'B', status: 'pending', email: 'cedric.blake@example.com', city: 'France' },
  { id: 45, name: 'Alice Smith', age: 16, grade: 'A', status: 'active', email: 'alice.smith@example.com', city: 'Paris' },
  { id: 46, name: 'Bob Johnson', age: 16, grade: 'B+', status: 'active', email: 'bob.johnson@example.com', city: 'Paris' },
  { id: 47, name: 'Charlie Brown', age: 17, grade: 'B', status: 'pending', email: 'charlie.brown@example.com', city: 'Paris' },
  { id: 48, name: 'Diana Prince', age: 17, grade: 'A-', status: 'active', email: 'diana.prince@example.com', city: 'Paris' },
  { id: 49, name: 'Bruce Wayne', age: 18, grade: 'A', status: 'active', email: 'bruce.wayne@example.com', city: 'Gotham' },
  { id: 50, name: 'Clark Kent', age: 18, grade: 'A+', status: 'pending', email: 'clark.kent@example.com', city: 'Metropolis' }
];
