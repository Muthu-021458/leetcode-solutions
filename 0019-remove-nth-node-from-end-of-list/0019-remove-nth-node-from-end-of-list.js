/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
var removeNthFromEnd = function(head, n) {
    let sentinalNode = new ListNode(0,head);
    let length = 0;
    let curr = head;
    while(curr){
        curr = curr.next;
        length++;
    }
    let prev = sentinalNode;
    for(let i=0;i<length-n;i++){
       prev = prev.next;     
    }
    prev.next = prev.next.next;
   return sentinalNode.next; 
};