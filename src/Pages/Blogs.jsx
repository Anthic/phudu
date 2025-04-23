import { Link } from "react-router-dom";

const Blogs = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">React Concepts Explained</h1>
        
        <div className="space-y-10">
          {/* useState Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">What is useState and how does it work in React?</h2>
            <div className="prose max-w-none text-gray-700">
              <p>
                <code>useState</code> is a React Hook that lets you add state to functional components. It works by:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Taking an initial state value as argument</li>
                <li>Returning an array with two elements: the current state and a function to update it</li>
                <li>Triggering re-renders when the state updates</li>
              </ul>
              <pre className="bg-gray-100 p-4 rounded mt-4 overflow-x-auto">
                {`// Example usage
const [count, setCount] = useState(0);`}
              </pre>
            </div>
          </div>

          {/* useEffect Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">What is the purpose of useEffect in React?</h2>
            <div className="prose max-w-none text-gray-700">
              <p>
                <code>useEffect</code> handles side effects in functional components. Its main purposes are:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Performing data fetching</li>
                <li>Setting up subscriptions</li>
                <li>Manually changing the DOM</li>
                <li>Cleaning up before component unmounts</li>
              </ul>
              <pre className="bg-gray-100 p-4 rounded mt-4 overflow-x-auto">
                {`// Example: Fetch data on component mount
useEffect(() => {
  fetchData();
}, []);`}
              </pre>
            </div>
          </div>

          {/* Custom Hooks Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">What is a custom hook in React and when should you use one?</h2>
            <div className="prose max-w-none text-gray-700">
              <p>
                A custom hook is a JavaScript function that uses other hooks to encapsulate reusable logic. Use them when:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>You need to share logic between components</li>
                <li>Your component logic becomes complex</li>
                <li>You want to abstract away implementation details</li>
              </ul>
              <pre className="bg-gray-100 p-4 rounded mt-4 overflow-x-auto">
                {`// Example custom hook
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}`}
              </pre>
            </div>
          </div>

          {/* Controlled vs Uncontrolled Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Difference between controlled and uncontrolled components?</h2>
            <div className="prose max-w-none text-gray-700">
              <table className="min-w-full mt-4 border">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left">Controlled</th>
                    <th className="px-4 py-2 text-left">Uncontrolled</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-2 border">React controls the value</td>
                    <td className="px-4 py-2 border">DOM controls the value</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border">Uses state and onChange</td>
                    <td className="px-4 py-2 border">Uses refs to access values</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border">Better for validation</td>
                    <td className="px-4 py-2 border">Better for simple forms</td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-4">
                Controlled components are generally preferred as they provide better control and predictability.
              </p>
            </div>
          </div>

          {/* useFormStatus Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">About useFormStatus()</h2>
            <div className="prose max-w-none text-gray-700">
              <p>
                <code>useFormStatus()</code> is a React Hook (introduced in React 19) that provides information about the status of a form submission.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Returns an object with <code>pending</code>, <code>data</code>, <code>method</code>, and <code>action</code> properties</li>
                <li>Helps track form submission state without manual state management</li>
                <li>Useful for showing loading indicators during form submission</li>
              </ul>
              <pre className="bg-gray-100 p-4 rounded mt-4 overflow-x-auto">
                {`// Example usage
function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit'}
    </button>
  );
}`}
              </pre>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link to="/" className="text-blue-600 hover:underline font-medium">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
