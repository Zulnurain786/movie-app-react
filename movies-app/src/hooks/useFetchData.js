  import { useState, useEffect } from 'react'
  import { movieApi } from '../constants/axios' 

  const useFetchData = (endpoint) => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
      const fetchData = async () => {
        try {
          setLoading(true)
          const response = await movieApi.get(endpoint)
          setData(response.data)
        } catch (err) {
          setError(err.response?.data?.message || err.message || err)
        } finally {
          setLoading(false)
        }
      }

      if (endpoint) {
        fetchData()
      }
    }, [endpoint])

    return { data, loading, error }
  }

  export default useFetchData