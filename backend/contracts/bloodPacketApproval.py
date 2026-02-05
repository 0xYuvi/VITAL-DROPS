#!/usr/bin/env python3
"""
Blood Packet Approval Program for Algorand

This PyTeal contract manages the lifecycle of blood packets in the Vital Drops system.
It ensures that blood packets can only be transferred according to the rules of the
blood donation system.
"""

from pyteal import *

def approval_program():
    """
    Approval program for blood packet management
    """
    # Handle each transaction type
    handle_creation = Seq([
        App.globalPut(Bytes("creator"), Txn.sender()),
        Return(Int(1))
    ])
    
    # Register a new blood packet
    handle_register = Seq([
        Assert(
            And(
                # Only the creator can register new blood packets
                Txn.sender() == App.globalGet(Bytes("creator")),
                # Must have correct number of arguments
                Txn.application_args.length() == Int(6)
            )
        ),
        # Store blood packet information
        App.localPut(Int(0), Txn.application_args[1], Txn.application_args[2]),  # Donor ID
        App.localPut(Int(0), Txn.application_args[3], Txn.application_args[4]),  # Blood Type
        App.localPut(Int(0), Txn.application_args[5], Txn.application_args[6]),  # Collection Date
        Return(Int(1))
    ])
    
    # Transfer blood packet to hospital
    handle_transfer = Seq([
        Assert(
            And(
                # Must have correct number of arguments
                Txn.application_args.length() == Int(3),
                # Must be transferring to a valid hospital
                Txn.accounts[1] != Global.zero_address()
            )
        ),
        # Update ownership
        App.localPut(Int(1), Txn.application_args[1], Txn.application_args[2]),  # Hospital ID
        App.localPut(Int(1), Txn.application_args[3], Bytes("in_transit")),      # Status
        Return(Int(1))
    ])
    
    # Mark blood packet as used
    handle_use = Seq([
        Assert(
            And(
                # Must have correct number of arguments
                Txn.application_args.length() == Int(2)
            )
        ),
        # Update status to used
        App.localPut(Int(0), Txn.application_args[1], Txn.application_args[2]),  # Status = used
        Return(Int(1))
    ])
    
    # Delete blood packet (when expired or used)
    handle_delete = Seq([
        Assert(
            And(
                # Only the creator can delete
                Txn.sender() == App.globalGet(Bytes("creator"))
            )
        ),
        Return(Int(1))
    ])
    
    # Main control flow
    program = Cond(
        [Txn.application_id() == Int(0), handle_creation],
        [Txn.on_completion() == OnComplete.OptIn, Return(Int(1))],
        [Txn.on_completion() == OnComplete.CloseOut, Return(Int(1))],
        [Txn.on_completion() == OnComplete.UpdateApplication, Return(Int(0))],
        [Txn.on_completion() == OnComplete.DeleteApplication, handle_delete],
        [Txn.application_args[0] == Bytes("register"), handle_register],
        [Txn.application_args[0] == Bytes("transfer"), handle_transfer],
        [Txn.application_args[0] == Bytes("use"), handle_use]
    )
    
    return program

def clear_state_program():
    """
    Clear state program - always approves
    """
    return Return(Int(1))

if __name__ == "__main__":
    # Compile the programs
    approval = compileTeal(approval_program(), Mode.Application, version=6)
    clear_state = compileTeal(clear_state_program(), Mode.Application, version=6)
    
    # Write to files
    with open("bloodPacketApproval.teal", "w") as f:
        f.write(approval)
    
    with open("bloodPacketClearState.teal", "w") as f:
        f.write(clear_state)