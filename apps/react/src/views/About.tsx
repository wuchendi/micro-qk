export default function About() {
  return (
    <>
      <h1>about</h1>
      <button
        type="button"
        onClick={() => {
          throw new Error('抛出错误123')
        }}
      >
        throw error
      </button>
    </>
  )
}
