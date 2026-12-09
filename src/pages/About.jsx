import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router'

const About = () => {
  const [data, setData] = useState([])

  const fetchdata = async () => {
    try {
      const res = await axios.get("http://localhost:3000/getuser")
      setData(res.data.user)
    } catch (error) {
      console.log(error)
    }
  }


  const deleteUser = async (data)=>{
    try {
      const res = await axios.delete(`http://localhost:3000/deleteuser/${data}`)
      alert("user deleted vayo ok ")
      fetchdata()
      
    } catch (error) {
      
    }
  }

  useEffect(() => {
    fetchdata()
  }, [])

  return (
    <div style={{ padding: "30px" }}>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left"
        }}
      >

        <thead>
          <tr style={{ backgroundColor: "#2563eb", color: "white" }}>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>SN</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Firstname</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Lastname</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Email</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Contact</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Contact</th>
               <th style={{ padding: "12px", border: "1px solid #ddd" }}>password</th>

          </tr>
        </thead>

        <tbody>
          {
            data.map((q, i) => {
              return (
                <tr key={i}>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {i + 1}
                  </td>

                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {q.firstname}
                  </td>

                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {q.lastname}
                  </td>

                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {q.email}
                  </td>

                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {q.contact}
                  </td>

                   <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {q.password}
                  </td>

                   <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    <button onClick={()=>{deleteUser(q._id)}}>delete</button>
                   <Link to={`/edituser/${q._id}`}><button>update</button></Link> 
                  </td>
                </tr>

              )
            })
          }
        </tbody>

      </table>

    </div>
  )
}

export default About