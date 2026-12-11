import { useEffect, useState } from 'react'
import { Spinner } from './components/atoms/Spinner'
import { Pagination } from './components/molecules/Pagination'
import { Carousel } from './components/organisms/Carousel'
import { Footer } from './components/organisms/Footer'
import { Header } from './components/organisms/Header'
import { ProductContainer } from './features/products/components/ProductContainer'
import { getProducts } from './features/products/services/products.service'
import type { ProductsResponse } from './features/products/types'
import type { CategoriesResponse } from './features/products/types'
import { getCategories } from './features/categories/services/categories.service'
import { CategoryList } from './features/categories/components/Categorylist'




const pageSize = 10

function App() {
  const [page, setPage] = useState(1)
  const [response, setResponse] = useState<ProductsResponse | null>(null)
  const [categoriesResponse, setCategoriesResponse] = useState<CategoriesResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
//La pantalla muestra las categorías en horizontal y permite navegar entre páginas. Si la tabla está vacía, el GET devuelve categories como un arreglo vacío y la pantalla muestra «No hay categorías disponibles». Si falla la consulta, la sección muestra el error y el catálogo sigue funcionando.
  useEffect(() => {
    let ignoreResult = false
    async function loadCategories() {
      try {
        const data = await getCategories(page, pageSize)

        if (!ignoreResult) {
          setCategoriesResponse(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }
    async function loadProducts() {
      try {
        const data = await getProducts(page, pageSize)

        if (!ignoreResult) {
          setResponse(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }

    void loadProducts()
    void loadCategories()
    return () => {
      ignoreResult = true
    }
  }, [page])

  function changePage(nextPage: number) {
    setIsLoading(true)
    setHasError(false)
    setPage(nextPage)
  }

  const totalPages = response ? Math.ceil(response.count / response.limit) : 0
  const slides = response?.data.flatMap(({ id, name, imageUrl }) => (
    imageUrl?.trim() ? [{ id, title: name, imageUrl }] : []
  )) ?? []

  return (
    <> 
    
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-900">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
        <div>
        {isLoading && <Spinner label="Cargando categorías…" />}
        {!isLoading && hasError && (
          <p role="alert" className="text-red-700">No se pudieron cargar las categorías.</p>
        )}
        {!isLoading && !hasError && categoriesResponse && (
          categoriesResponse.data.length > 0
            ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(25px,1fr))] gap-4">
                {categoriesResponse.data.map((category) => (
                  <CategoryList key={category.id} category={category} />
                ))}
              </div>
            )
            : <p role="status">No hay categorías disponibles.</p>
        )}
        
        <Pagination
          page={page}
          totalPages={totalPages}
          isLoading={isLoading}
          onPageChange={changePage}
        />
    </div>
        <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Productos</h1>

        {isLoading && <Spinner label="Cargando productos…" />}
        {!isLoading && hasError && (
          <p role="alert" className="text-red-700">No se pudieron cargar los productos.</p>
        )}
        {!isLoading && !hasError && response && (
          response.data.length > 0
            ? (
              <>
                <Carousel slides={slides} onSelect={(id) => document.getElementById(`product-${id}`)?.focus()} />
                <ProductContainer products={response.data} />
              </>
            )
            : <p role="status">No hay productos para mostrar.</p>
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          isLoading={isLoading}
          onPageChange={changePage}
        />
      </main>
      <Footer />
    </div>
    </>
  )
}

export default App
