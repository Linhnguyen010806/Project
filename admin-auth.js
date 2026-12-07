// Tạo tài khoản mẫu nếu chưa có
if (!localStorage.getItem('bs_users')) {
  localStorage.setItem('bs_users', JSON.stringify([
    { username: 'admin', password: '123456', role: 'admin', name: 'Quản trị viên' },
    { username: 'user1', password: '123456', role: 'user', name: 'Khách hàng thường' }
  ]));
}

// Chặn nếu chưa đăng nhập hoặc không phải admin
function requireAdmin() {
  const session = JSON.parse(sessionStorage.getItem('bs_admin_session'));
  if (!session || session.role !== 'admin') {
    window.location.href = 'admin-login.html';
    return null;
  }
  return session;
}

// Đăng xuất
function logoutAdmin() {
  sessionStorage.removeItem('bs_admin_session');
  window.location.href = 'admin-login.html';
}

// Đổi mật khẩu admin
function changeAdminPass(oldP, newP, confirmP) {
  const session = JSON.parse(sessionStorage.getItem('bs_admin_session'));
  if (!session) return { ok: false, msg: 'Chưa đăng nhập!' };
  if (oldP !== session.password) return { ok: false, msg: 'Mật khẩu hiện tại sai!' };
  if (newP.length < 6) return { ok: false, msg: 'Mật khẩu mới ít nhất 6 ký tự!' };
  if (newP !== confirmP) return { ok: false, msg: 'Mật khẩu xác nhận không khớp!' };

  const users = JSON.parse(localStorage.getItem('bs_users')) || [];
  const idx = users.findIndex(u => u.username === session.username);
  if (idx !== -1) {
    users[idx].password = newP;
    localStorage.setItem('bs_users', JSON.stringify(users));
  }
  session.password = newP;
  sessionStorage.setItem('bs_admin_session', JSON.stringify(session));
  return { ok: true, msg: 'Đổi mật khẩu thành công!' };
}