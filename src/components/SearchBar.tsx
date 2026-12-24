import React, { useCallback, useEffect, useState } from "react"
import { Input } from "./ui/input"
import { debounce } from "lodash"
import { useSearchParams } from "@/lib/use-search-params"
import { Search } from "lucide-react"

interface SearchBarProps {
  title: string
}

const SearchBar: React.FC<SearchBarProps> = ({ title }) => {
  const [params, setParams] = useSearchParams()
  const searchParam = params.get("search") || ""
  const [inputValue, setInputValue] = useState(searchParam)

  // Create debounced handleSearch only once
  const debouncedSearch = useCallback(
    debounce((term: string) => {
      const newParams = new URLSearchParams(params)
      if (term) {
        newParams.set("search", term)
      } else {
        newParams.delete("search")
      }
      setParams(newParams)
    }, 300),
    [params, setParams]
  )

  useEffect(() => {
    setInputValue(searchParam)
  }, [searchParam])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    debouncedSearch(value)
  }

  return (
    <div className="flex w-full items-center justify-between gap-3 rounded-t-md bg-white px-4 py-3">
      <div className="relative w-[340px] rounded bg-gray-100">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder={title}
          value={inputValue}
          onChange={handleChange}
          className="h-10 border-none pl-9 text-[13px]"
        />
      </div>
    </div>
  )
}

export default SearchBar
