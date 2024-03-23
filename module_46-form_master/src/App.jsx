import './App.css'
import Grandpa from './components/Grandpa/Grandpa'
// import ReusableForm from './ReusableForm/ReusableForm'
// import HookForm from './components/SimpleForm/HookForm/HookForm'
// import RefForm from './components/SimpleForm/RefForm/RefForm'
// import SimpleForm from './components/SimpleForm/SimpleForm'
// import StatefulForm from './components/SimpleForm/StatefulForm/StatefulForm'

function App() {

  // const handleSignUpSubmit = data => {
  //   console.log('Sign Up Data: ',data)
  // }

  // const handleUpdateProfile = data => {
  //   console.log('Update Data: ', data)
  // }

  return (
    <>
      <h1>Form MAster</h1>
      <Grandpa></Grandpa>
      {/* <SimpleForm></SimpleForm> */}
      {/* <StatefulForm></StatefulForm> */}
      {/* <RefForm></RefForm> */}
      {/* <HookForm></HookForm> */}
      {/* <ReusableForm
      formTitle={'Sign Up'}
      handleSubmit={handleSignUpSubmit}
      >
        <div>
          <h2>Sign up</h2>

        <p>Please sign up right now</p>
        </div>
      </ReusableForm>
      <ReusableForm
      formTitle={'Profile Update'}
      handleSubmit={handleUpdateProfile}
      submitBtnText='Update'>

        <div>
          <h2>Update Profile</h2>
          <p>Always keep your profile updated</p>
        </div>
      </ReusableForm> */}
    </>
  )
}

export default App
