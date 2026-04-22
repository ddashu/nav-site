const bcrypt = require('bcryptjs');

const password = 'admin';
const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('Password:', password);
  console.log('Hash:', hash);
  
  // 验证
  bcrypt.compare(password, hash, (err, result) => {
    console.log('Verification:', result);
  });
});
