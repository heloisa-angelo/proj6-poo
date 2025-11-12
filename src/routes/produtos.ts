import express from "express";

const router = express.Router()
const produtosArr = [
  { "id": 1, "nome": "Mouse Gamer", "preco": 120 },
  { "id": 2, "nome": "Teclado Mecânico", "preco": 350 },
  { "id": 3, "nome": "Monitor Full HD", "preco": 900 }
]



router.get("/", (req, res) => {
    res.json(produtosArr)
})

router.get("/:id", (req, res) => {
    const { id } = req.params
    let index = parseInt(id)
    res.json(produtosArr[index-1])
    
})



router.post("/", (req, res) => {
    const produtoNovo = req.body
    res.json(produtoNovo)
    produtosArr.push(produtoNovo)
})

export default router