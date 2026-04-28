import { useState, useEffect } from "react";

function useCountry(code) {
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!code) {
      setCountry(null);
      setError(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch country data");
        }
        return res.json();
      })
      .then((data) => {
        setCountry(data[0] || null); // Defensive: handle empty array
      })
      .catch((err) => {
        setError(err.message);
        setCountry(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [code]);

  return { country, loading, error };
}

export default useCountry;
