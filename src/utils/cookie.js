export function setCookieUntilEndOfToday(name, value) {
  const expireDate = new Date();

  expireDate.setHours(24, 0, 0, 0);

  document.cookie = `${name}=${value}; expires=${expireDate.toUTCString()}; path=/`;
}

export function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop().split(";").shift();
  }
  return null;
}

export function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}
