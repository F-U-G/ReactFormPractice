import React from "react"
import ReactDOM from "react-dom/client"

function App() {
  //the onSubmit way to handle form submits
  /*
  function handleSubmit(event) {
    event.preventDefault() 
    const formElement = event.currentTarget // take from the submitted form data
    const formData = new FormData(formElement) // turn into FormData object
    const email = formData.get("email") // extract data
    // here you would send data to a back end probably
    formElement.reset()
  }
  */

  // here's a better way:
  function signUp(formData) {
    const email = formData.get("email")
    // resets the form automatically
    // you also dont need to specify post when using the action way.
    // does not refresh either so you dont need to prevent default.
  }

  return (
    <div>
      <h2>Sign Up Form</h2>
      <form action={signUp}/*onSubmit={handleSubmit} method="post"*/>
        <label htmlFor="email">Email:</label>
        <input id="email" type="email" name="email" placeholder="email@example.com" /> 

        <label htmlFor="password">Password:</label>
        <input id="password" type="password" name="password" />

        <button>Submit</button>
      </form>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
