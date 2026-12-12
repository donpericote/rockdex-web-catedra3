// Datos ficticios de usuarios y descubrimientos para el dashboard
export const USERS_BY_MONTH = [
  { month: "Ene", users: 42 }, { month: "Feb", users: 58 }, { month: "Mar", users: 75 },
  { month: "Abr", users: 91 }, { month: "May", users: 110 }, { month: "Jun", users: 128 },
  { month: "Jul", users: 119 }, { month: "Ago", users: 146 }, { month: "Sep", users: 171 },
  { month: "Oct", users: 190 }, { month: "Nov", users: 214 }, { month: "Dic", users: 236 },
];
export const TOTAL_USERS = USERS_BY_MONTH.reduce((s, m) => s + m.users, 0);

// Descubrimientos por roca: valor fijo derivado del id (ficticio pero estable)
export const discoveriesOf = (rock) => ((rock.id * 53) % 170) + 25;
