// UART receiver FSM. Supply one sample per bit, aligned to the bit centre.
module uart(input logic clk, reset, rx, output logic [7:0] data, output logic valid);
    typedef enum logic [1:0] {IDLE, DATA, STOP, WAIT_HIGH} state_t;
    state_t state;
    logic [2:0] bit_number;

    always @(posedge clk) begin
        valid <= 0;
        if (reset) begin
            state <= IDLE;
            bit_number <= 0;
            data <= 0;
        end else case (state)
            IDLE: if (!rx) begin
                bit_number <= 0;
                state <= DATA;
            end
            DATA: begin
                data[bit_number] <= rx;
                bit_number <= bit_number + 1'b1;
                if (bit_number == 7) state <= STOP;
            end
            STOP: begin
                valid <= rx;
                state <= rx ? IDLE : WAIT_HIGH;
            end
            WAIT_HIGH: if (rx) state <= IDLE;
        endcase
    end
endmodule

`ifdef TEST_UART
module tb;
    logic clk = 0, reset = 1, rx = 1;
    wire [7:0] data;
    wire valid;
    uart dut(.*);
    always #5 clk = ~clk;
    task sample(input bit value);
        @(negedge clk);
        rx = value;
        @(posedge clk);
        #1;
    endtask
    task frame(input [7:0] payload, input bit stop);
        sample(0);
        for (integer i=0; i<8; i++) begin
            sample(payload[i]);
            if (valid !== 0) $fatal(1,"early valid");
        end
        sample(stop);
        if (valid !== stop || data !== payload) $fatal(1,"bad frame");
    endtask
    initial begin
        $dumpfile("uart.vcd");
        $dumpvars(0,tb);
        @(negedge clk);
        reset=0;
        frame(8'ha5,1);
        frame(8'h13,0);
        repeat(10) begin
            sample(0);
            if (valid !== 0) $fatal(1,"framing error");
        end
        sample(1);
        frame(8'h42,1);
        $display("PASS: good frame, bad stop, resynchronization");
        $finish;
    end
endmodule
`endif
