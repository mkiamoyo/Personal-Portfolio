import PageHeader from './PageHeader'

const RESOURCES = [
  { id: 1, name: 'React 19', use: 'UI library, hooks, portals, Suspense', url: 'https://react.dev' },
  { id: 2, name: 'Vite', use: 'Build tool and dev server', url: 'https://vite.dev' },
  { id: 3, name: 'React Router', use: 'Page routing (Home, Gallery, Contact, Credits)', url: 'https://reactrouter.com' },
  { id: 4, name: 'Sass (SCSS)', use: 'Variables, mixins, maps and nesting', url: 'https://sass-lang.com' },
  { id: 5, name: 'react-icons (Feather Icons)', use: 'Navigation icons', url: 'https://react-icons.github.io/react-icons/' },
  { id: 6, name: 'Google Fonts: DM Sans, Playfair Display', use: 'Typography (SIL Open Font License)', url: 'https://fonts.google.com' },
  { id: 7, name: 'W3C Markup Validation Service', use: 'HTML validation', url: 'https://validator.w3.org' },
  { id: 8, name: 'W3C CSS Validation Service', use: 'CSS validation', url: 'https://jigsaw.w3.org/css-validator/' },
  { id: 9, name: 'Photos', use: 'Personal photos by Mari Krisha Iana Amoyo used in the gallery and profile', url: null },
  { id: 10, name: 'APC MOBPROG course materials', use: 'Concepts and requirements for this midterm project', url: null }
]

const Credits = () => (
  <section id="credits">
    <PageHeader
      eyebrow="RESOURCE DOCUMENTATION"
      title="Resources &"
      highlight="Credits."
      current="Credits"
      description="Every tool, library, font and asset used to build this site."
    />

    <div className="credits-wrap">
      <table className="credits-table">
        <caption>Resources used in this project</caption>
        <thead>
          <tr>
            <th scope="col">Resource</th>
            <th scope="col">Used for</th>
            <th scope="col">Link</th>
          </tr>
        </thead>
        <tbody>
          {RESOURCES.map(({ id, name, use, url }) => (
            <tr key={id}>
              <th scope="row">{name}</th>
              <td>{use}</td>
              <td>
                {url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {url.replace('https://', '')}
                  </a>
                ) : (
                  '—'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
)

export default Credits
