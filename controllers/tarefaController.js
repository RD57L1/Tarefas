const tarefaModel = require('../models/tareaModel');


// Listar
exports.listarTarefas = (req, res) => {
    const tarefas = tarefaModel.listar();
    res.json(tarefas)
};

// criar 
exports.criarTarefa = (req, res) => {
    const { titulo } = req.body;
    const novaTarefa = tarefaModel.criar(titulo);
    res.status(201).json(novaTarefa);
};

// Buscar pelo ID
exports.buscarTarefaPorId = (req, res) => {
    console.log("ROTA DE ID FOI CHAMADA ");
    const { id } = req.params;
    const tarefa = tarefaModel.buscarTarefaPorId(id);

    if (!tarefa) {
        return res.status(404).json({ mensagem: "Tarefa não encontrada " });
    }

    res.json(tarefa);
};

// Editar 
exports.editarTarefa = (req, res) => {
    const { id } = req.params;
    const { titulo } = req.body;

    const tarefa = tarefaModel.atualizar(id, titulo);

    if (!tarefa) {
        return res.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    res.json(tarefa);
};

// Excluir
exports.excluirTarefa = (req, res) => {
    const { id } = req.params;
    const removido = tarefaModel.remover(id);

    if (!removido) {
        return res.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    res.json({ mensagem: "Tarefa removida com sucesso" });
}; 