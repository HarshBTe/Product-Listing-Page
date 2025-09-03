import bcrypt from 'bcryptjs';

// Users stored in localStorage under "plp_users" as array of { id, name, email, passwordHash }
// Current session stored as "plp_current_user" -> { id, name, email }

function _readUsers(){
  try {
    const raw = localStorage.getItem('plp_users');
    return raw ? JSON.parse(raw) : [];
  } catch(e) { return []; }
}
function _writeUsers(users){
  localStorage.setItem('plp_users', JSON.stringify(users));
}

export async function signUp(name, email, password){
  const users = _readUsers();
  const exists = users.find(u => u.email === email.toLowerCase());
  if (exists) throw new Error('User already exists');
  const salt = bcrypt.genSaltSync(8);
  const hash = bcrypt.hashSync(password, salt);
  const id = Date.now().toString();
  const user = { id, name, email: email.toLowerCase(), passwordHash: hash };
  users.push(user);
  _writeUsers(users);
  // set session
  const publicUser = { id, name, email: user.email };
  localStorage.setItem('plp_current_user', JSON.stringify(publicUser));
  return publicUser;
}

export async function signIn(email, password){
  const users = _readUsers();
  const user = users.find(u => u.email === email.toLowerCase());
  if (!user) throw new Error('Invalid credentials');
  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) throw new Error('Invalid credentials');
  const publicUser = { id: user.id, name: user.name, email: user.email };
  localStorage.setItem('plp_current_user', JSON.stringify(publicUser));
  return publicUser;
}

export function signOut(){
  localStorage.removeItem('plp_current_user');
}

export function getCurrentUser(){
  try {
    return JSON.parse(localStorage.getItem('plp_current_user'));
  } catch(e) { return null; }
}
