@Test
@DisplayName("cancelarPedido lanza excepción si el pedido está ENVIADO")
void shouldLanzarExcepcionAlCancelarPedidoEnviado() {
    // Arrange: un pedido en estado ENVIADO no puede cancelarse
    Pedido pedido = new Pedido();
    pedido.setId(3L);
    pedido.setEstado(EstadoPedido.ENVIADO);
    when(pedidoRepository.findById(3L)).thenReturn(Optional.of(pedido));
    // Act y Assert: se espera que el método falle con la excepción de negocio
    assertThrows(EstadoInvalidoException.class,
            () -> pedidoService.cancelarPedido(3L));
    // El estado no debe haber cambiado y no debe persistirse
    assertEquals(EstadoPedido.ENVIADO, pedido.getEstado());
    verify(pedidoRepository, never()).save(any(Pedido.class));
}