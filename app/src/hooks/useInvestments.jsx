import { useEffect, useState } from "react";
import { getInvestments } from "../Services/api";

export function useInvestments() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getInvestments()
      .then(data => setInvestments(data))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { investments, loading, error };
}