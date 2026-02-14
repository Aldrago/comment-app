const useTreeTraversel = () => {

    const insertNode = (tree, commentId, message) => {
        
        if(tree.id === commentId) {
            tree.reply.unshift( {
                id : new Date().getTime(),
                message : message,
                reply : []
            })
            return tree;
        }
        
        let latestNode = []
        latestNode = tree.reply.map( (comment) => {
            return insertNode(comment, commentId, message)
        })

        return {...tree, reply : latestNode};
    }

    return { insertNode }

}

export default useTreeTraversel