import React from 'react'
import { useApi } from '../context/Apicontext'
import { usetheme } from '../context/Toggletheme'

const Latest = () => {
    const { state } = useApi()
    const { state: state1 } = usetheme()

    return (
        <div className={state1.darkmode ? "dark" : "light"}>
            <h2>Latest Books</h2>

            <div>
                {state.list.slice(0, 10).map((book) => (
                    <div key={book.id}>
                        <img src={book.formats["image/jpeg"]} alt={book.title} />
                        <h3>{book.title}</h3>
                        <p>{book.authors?.[0]?.name}</p>

                        
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Latest