export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="bg-white rounded-lg shadow-2xl p-12 text-center">
        <h1 className="text-6xl font-bold text-gray-800 mb-4">
          Hello, World!
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          Written in Rust 🦀
        </p>
        <div className="bg-gray-100 rounded-md p-4 font-mono text-left">
          <code className="text-sm text-gray-800">
            fn main() &#123;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;println!(&quot;Hello, World!&quot;);<br />
            &#125;
          </code>
        </div>
      </div>
    </div>
  );
}
