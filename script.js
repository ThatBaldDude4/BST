import { mergeSort } from "./mergeSort.js";

class Node {
    constructor(value = null, left = null, right = null) {
        this.value = value;
        this.right = right;
        this.left = left;
    };
};

class Tree {
    constructor(array) {
        this.array = array;
        this.root = this.#buildTree(array);
    };

    includes(value, node = this.root) {
        if (!node) {return false}
        if (node.value === value) {return true};

        if (value < node.value) {
            return this.includes(value, node.left);
        }
        if (value > node.value) {
            return this.includes(value, node.right);
        }
    }

    insert(value, node = this.root) {
        if (node === null) {
            return new Node(value);
        };
        if (value === node.value) {return node}

        if (value < node.value) {
            node.left = this.insert(value, node.left);
        }else {
            node.right = this.insert(value, node.right);
        }
        return node;
    }

    deleteItem(value, node = this.root) {
        if (node === null) {
            return;
        };

        if (!node.left && !node.right) {
            if (value === node.value) {return null};
        };

        if (!node.left && node.right || !node.right && node.left) {
            if (value === node.value ) {
                return node.left ? node.left : node.right;
            }
        }

        if (node.left && node.right) {
            console.log("two paths");
            if (value === node.value) {
                let leftTree = node.left;

                while(leftTree.right !== null) {
                    console.log(leftTree.value);
                    leftTree = leftTree.right;
                }
                node.left = this.deleteItem(leftTree.value, node.left);
                node.value = leftTree.value;
                return node;
            }
        }

        if (value < node.value) {
            node.left = this.deleteItem(value, node.left);
        }else {
            node.right = this.deleteItem(value, node.right);
        };

        return node;
    }

    levelOrderForEach(callback, que = [this.root]) {
        if (!callback) {throw new Error("Invalid callback")};
        if (!que[0]) {return}
        while(que.length > 0) {
            let node = que[0];
            que.shift();
            callback(node.value);
            if (node.left) {que.push(node.left)};
            if (node.right) {que.push(node.right)};
        }
        return
    };

    levelOrderForEachHybridRec(callback, que = [this.root]) {
        if (!callback) {throw new Error("Invalid callback")};
        if (!que[0]) {return};
        let queCopy = [...que];
        queCopy.forEach((node) => {
            que.shift();
            callback(node.value);
            if (node.left) {que.push(node.left)};
            if (node.right) {que.push(node.right)};
        });
        
        if (que.length > 0) {
            this.levelOrderForEach(callback, que);
        }
        return
    };

    levelOrderForEachPureRec(callback, que = [this.root]) {
        if (que.length <= 0) {return};
        if (!que[0]) {return};
        let node = que[0];
        que.shift();
        callback(node.value);
        if (node.left) {que.push(node.left)};
        if (node.right) {que.push(node.right)};

        this.levelOrderForEachPureRec(callback, que);
        return;
    };

    inOrderForEach(callback, node = this.root) {
        if (!callback) {throw new Error("Invalid Callback")};
        if (!node) {return};

        this.inOrderForEach(callback, node.left);
        callback(node.value);
        this.inOrderForEach(callback, node.right);

        return;
    };

    preOrderForEach(callback, node = this.root) {
        if (!callback) {throw new Error("Invalid Callback")};
        if (!node) {return};

        callback(node.value);
        this.preOrderForEach(callback, node.left);
        this.preOrderForEach(callback, node.right);

        return
    };

    postOrderForEach(callback, node = this.root) {
        if (!callback) {throw new Error("Invalid Callback")};
        if (!node) {return};

        this.postOrderForEach(callback, node.left);
        this.postOrderForEach(callback, node.right);
        callback(node.value);

        return;
    };

    height(value, node = this.root) {
        if (!node) {return};
        while(node.value !== value) {
            node = value < node.value ? node.left : node.right;
            if (!node) {return undefined};
        };
        return this.heightHelper(node);
    };

    heightHelper(node) {
        if (!node) {
            return -1;
        }

        return Math.max(this.heightHelper(node.left), this.heightHelper(node.right)) + 1;
    };

    depth(value, node = this.root) {
        if (!node) {return};
        let result = 0;
        while (node.value !== value) {
            node = value < node.value ? node.left : node.right;
            if (!node) {return};
            result++;
        };
        return result;
    }

    isBalanced(node = this.root) {
        if (!node) {return true};
        if (!node.left && !node.right) {return true}

        let leftHeight = this.heightHelper(node.left);
        let rightHeight = this.heightHelper(node.right);
        let difference = leftHeight - rightHeight;
        
        let leftResult = this.isBalanced(node.left);
        let rightResult = this.isBalanced(node.right);

        return (difference <= 1 && difference >= -1) && leftResult && rightResult;
    }

    isBalancedHelper(node) {
        if (!node) {return};
        let leftHeight = this.heightHelper(node.left);
        let rightHeight = this.heightHelper(node.right);
        let difference = leftHeight - rightHeight;
        if (difference <= 1 && difference >= -1) {
            console.log("this is balanced");
            return true;
        }else {
            return false;
        }
    }

    rebalance(node = this.root) {
        if (this.isBalanced(node)) {
            return;
        }
        if (!node) {return};
        let resultArr = [];
        this.levelOrderForEach(nodeVal => resultArr.push(nodeVal));

        this.array = resultArr;
        this.root = this.#buildTree(this.array);
    }

    rebalanceHelper(value, result) {
        result.push(value);
    }


    #buildTreeRecur(arr, start, end) {
        if (start > end) return null;

        let mid = start + Math.floor((end - start) / 2);
        let root = new Node(arr[mid]);

        // Divide from middle element
        root.left = this.#buildTreeRecur(arr, start, mid - 1);
        root.right = this.#buildTreeRecur(arr, mid + 1, end);

        return root;
    };

    #buildTree(array) {
        let sortSet = new Set(mergeSort(array));
        let arr = [...sortSet];
        return this.#buildTreeRecur(arr, 0, arr.length - 1);
    }
};

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

function double(num) {
    console.log(num * 2);
    return
}

const tree = new Tree([1, 2, 3,4,5,6,7,8,9,10]);
tree.insert(4.5)
tree.insert(4.6)
tree.insert(4.9)
tree.insert(4.7)
tree.insert(4)
tree.insert(12)
tree.rebalance();
console.log(tree.isBalancedHelper(tree.root));
tree.levelOrderForEach(node => console.log(node, "Level Order"))
tree.preOrderForEach(val => console.log(val, "Pre Order"));
tree.postOrderForEach(val => console.log(val, "post Order"));
tree.inOrderForEach(val => console.log(val, "in Order"));

prettyPrint(tree.root)