export default function ProductSpecs({ specs }) {
  if (!specs || Object.keys(specs).length === 0) return null;

  return (
    <div className="bg-white rounded-sm shadow-card p-4 md:p-6">
      <h2 className="section-title mb-4">
        <span className="w-1 h-6 bg-flipkart-blue rounded-full" />
        Specifications
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <tbody>
            {Object.entries(specs).map(([key, value], index) => (
              <tr key={key} className={index % 2 === 0 ? 'bg-flipkart-gray-50' : 'bg-white'}>
                <td className="px-4 py-3 text-sm text-flipkart-gray-400 font-medium w-1/3 border-r border-flipkart-gray-100">
                  {key}
                </td>
                <td className="px-4 py-3 text-sm text-flipkart-gray-700">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
