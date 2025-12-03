const request = require('supertest')

it('Deve receber os dados de uma pessoa quando exitente  ', async () => {
    const resposta = await request('https://swapi.dev/api').get('/people/1')

    expect(resposta.status).toBe(200)
    expect(resposta.body.films).toBeDefined()
    expect(resposta.body.vehicles.length).toBeGreaterThan(0)
    expect(resposta.body.name).toBe('Luke Skywalker')

})

it('Deve retornar uma mesnagem de erro quando a pessoa não existir', async () => {
    const resposta = await request('https://swapi.dev/api').get('/people/9999')

    console.log(resposta.body)
    console.log(resposta.status)

    expect(resposta.status).toBe(404)
    expect(resposta.body.detail).toBe('Not found')
    expect(resposta.body).toMAtchObject({
        detail: "Not found"
    })

})






/* it('teste usando jest', ()=>{


});

it('1+1 deve ser igual a 2',()=>{
    const resultadoEsperado = 2;

    expect(1+1).toBe(resultadoEsperado)
}) */