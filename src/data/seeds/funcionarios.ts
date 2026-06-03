export const seed = [
  // Manager de Desarrollo
  { id:  1, numeroUnico: 10001, nombreCompleto: 'Rossi Vázquez, Franco',      email: 'f.rossi@ute.com.uy',       unidadId: 3, role: 'managerDesarrollo' as const },
  // Autoridades
  { id:  2, numeroUnico: 10002, nombreCompleto: 'Fernández Acosta, Patricia', email: 'p.fernandez@ute.com.uy',   unidadId: 3, role: 'autoridad' as const },
  // Técnicos de Desarrollo
  { id:  3, numeroUnico: 20001, nombreCompleto: 'Rodríguez, Joaquín',         email: 'j.rodriguez@ute.com.uy',   unidadId: 1, role: 'tecnicoDesarrollo' as const, areaFormacionId: 1 },
  { id:  4, numeroUnico: 20002, nombreCompleto: 'González, Mariana',          email: 'm.gonzalez@ute.com.uy',    unidadId: 1, role: 'tecnicoDesarrollo' as const, areaFormacionId: 1 },
  { id:  5, numeroUnico: 20003, nombreCompleto: 'Juárez, Felipe',             email: 'f.juarez@ute.com.uy',      unidadId: 2, role: 'tecnicoDesarrollo' as const, areaFormacionId: 2 },
  { id:  6, numeroUnico: 20004, nombreCompleto: 'Fleitas, Miguel',            email: 'm.fleitas@ute.com.uy',     unidadId: 1, role: 'tecnicoDesarrollo' as const, areaFormacionId: 3 },
  { id:  7, numeroUnico: 20005, nombreCompleto: 'Soria, Natalia',             email: 'n.soria@ute.com.uy',       unidadId: 2, role: 'tecnicoDesarrollo' as const, areaFormacionId: 2 },
  { id:  8, numeroUnico: 20006, nombreCompleto: 'Varela, Diego',              email: 'd.varela@ute.com.uy',      unidadId: 1, role: 'tecnicoDesarrollo' as const, areaFormacionId: 4 },
  // Autoridades
  { id: 26, numeroUnico: 10003, nombreCompleto: 'Silveira, Carmen',    email: 'c.silveira@ute.com.uy',   unidadId: 3, role: 'autoridad' as const },
  { id: 27, numeroUnico: 10004, nombreCompleto: 'Aguirre, Rodrigo',    email: 'r.aguirre@ute.com.uy',    unidadId: 3, role: 'autoridad' as const },
  { id: 28, numeroUnico: 10005, nombreCompleto: 'Braga, Elena',         email: 'e.braga@ute.com.uy',      unidadId: 3, role: 'autoridad' as const },
  { id: 29, numeroUnico: 10006, nombreCompleto: 'Masoller, Hugo',       email: 'h.masoller@ute.com.uy',   unidadId: 3, role: 'autoridad' as const },
  { id: 30, numeroUnico: 10007, nombreCompleto: 'Peñaloza, Inés',       email: 'i.penaloza@ute.com.uy',   unidadId: 3, role: 'autoridad' as const },
  { id: 31, numeroUnico: 10008, nombreCompleto: 'Velázquez, Tomás',     email: 't.velazquez@ute.com.uy',  unidadId: 3, role: 'autoridad' as const },
  // Técnicos de Formación
  { id:  9, numeroUnico: 30001, nombreCompleto: 'Bentancor, Martín',          email: 'm.bentancor@ute.com.uy',   unidadId: 1, role: 'tecnicoFormacion' as const },
  { id: 10, numeroUnico: 30002, nombreCompleto: 'Fagúndez, Lucía',            email: 'l.fagundez@ute.com.uy',    unidadId: 1, role: 'tecnicoFormacion' as const },
  { id: 11, numeroUnico: 30003, nombreCompleto: 'Fleitas, Andrés',            email: 'a.fleitas@ute.com.uy',     unidadId: 1, role: 'tecnicoFormacion' as const },
  { id: 12, numeroUnico: 30004, nombreCompleto: 'Kor, Lusiana',               email: 'l.kor@ute.com.uy',         unidadId: 2, role: 'tecnicoFormacion' as const },
  { id: 13, numeroUnico: 30005, nombreCompleto: 'Álvarez, Sebastián',         email: 's.alvarez@ute.com.uy',     unidadId: 1, role: 'tecnicoFormacion' as const },
  { id: 14, numeroUnico: 30006, nombreCompleto: 'Méndez, Carolina',           email: 'c.mendez@ute.com.uy',      unidadId: 2, role: 'tecnicoFormacion' as const },
  { id: 15, numeroUnico: 30007, nombreCompleto: 'Cabrera, Roberto',           email: 'r.cabrera@ute.com.uy',     unidadId: 1, role: 'tecnicoFormacion' as const },
  { id: 16, numeroUnico: 30008, nombreCompleto: 'Sánchez, Valeria',           email: 'v.sanchez@ute.com.uy',     unidadId: 3, role: 'tecnicoFormacion' as const },
  { id: 17, numeroUnico: 30009, nombreCompleto: 'Torres, Leandro',            email: 'l.torres@ute.com.uy',      unidadId: 1, role: 'tecnicoFormacion' as const },
  { id: 18, numeroUnico: 30010, nombreCompleto: 'Pereira, Jimena',            email: 'j.pereira@ute.com.uy',     unidadId: 2, role: 'tecnicoFormacion' as const },
  { id: 19, numeroUnico: 30011, nombreCompleto: 'Gómez, Fernando',            email: 'f.gomez@ute.com.uy',       unidadId: 1, role: 'tecnicoFormacion' as const },
  { id: 20, numeroUnico: 30012, nombreCompleto: 'Ríos, Alejandra',            email: 'a.rios@ute.com.uy',        unidadId: 4, role: 'tecnicoFormacion' as const },
  { id: 21, numeroUnico: 30013, nombreCompleto: 'Herrera, Pablo',             email: 'p.herrera@ute.com.uy',     unidadId: 1, role: 'tecnicoFormacion' as const },
  { id: 22, numeroUnico: 30014, nombreCompleto: 'Núñez, María José',          email: 'mj.nunez@ute.com.uy',      unidadId: 2, role: 'tecnicoFormacion' as const },
  { id: 23, numeroUnico: 30015, nombreCompleto: 'Ibáñez, Gustavo',            email: 'g.ibanez@ute.com.uy',      unidadId: 1, role: 'tecnicoFormacion' as const },
  { id: 24, numeroUnico: 30016, nombreCompleto: 'Paredes, Silvia',            email: 's.paredes@ute.com.uy',     unidadId: 3, role: 'tecnicoFormacion' as const },
  { id: 25, numeroUnico: 30017, nombreCompleto: 'Chagas, Omar',               email: 'o.chagas@ute.com.uy',      unidadId: 2, role: 'tecnicoFormacion' as const },
];
