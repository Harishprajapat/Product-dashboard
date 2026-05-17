const API_URL =
  "https://script.google.com/macros/s/AKfycbzW2RBGWrQumCgEFKqMqAafpaMWAB7G1umFCtDOx88BE0Oy7l6YW92a8OSwFAVyO8EoQg/exec";

export const fetchProducts = async () => {

  const response = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      accessToken: "MAGIPROP123",
    }),
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
  });

  return response.json();
};